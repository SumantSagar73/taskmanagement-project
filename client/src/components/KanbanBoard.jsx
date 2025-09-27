import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { FiChevronLeft, FiChevronRight, FiEdit, FiTrash2 } from 'react-icons/fi'

function groupByPriority(tasks) {
  return {
    high: tasks.filter(t => t.priority === 'high'),
    medium: tasks.filter(t => t.priority === 'medium'),
    low: tasks.filter(t => t.priority === 'low')
  }
}

export default function KanbanBoard({ onRefresh }) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [updatingMap, setUpdatingMap] = useState({})

  useEffect(() => { fetchAll(); }, [])

  async function fetchAll() {
    setLoading(true)
    setError(null)
    try {
      // fetch a reasonably large page so Kanban shows most tasks
      const res = await api.get(`/api/tasks?page=1&limit=1000`)
      setTasks(res.data.tasks || [])
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  function onDragStart(e, taskId) {
    e.dataTransfer.setData('text/plain', taskId)
    e.dataTransfer.effectAllowed = 'move'
  }

  function onDragOver(e) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  async function onDrop(e, newPriority) {
    e.preventDefault()
    const taskId = e.dataTransfer.getData('text/plain')
    if (!taskId) return

    const prevTasks = tasks
    const task = tasks.find(t => t._id === taskId)
    if (!task) return
    const prev = task.priority

    // optimistic update: move locally
    setTasks(prevTasks => prevTasks.map(t => t._id === taskId ? { ...t, priority: newPriority } : t))
    setUpdatingMap(m => ({ ...m, [taskId]: true }))
    setError(null)
    try {
      await api.patch(`/api/tasks/${taskId}/priority`, { priority: newPriority })
      if (onRefresh) onRefresh()
    } catch (err) {
      console.error('Priority update failed', err)
      // rollback
      setTasks(prevTasks => prevTasks.map(t => t._id === taskId ? { ...t, priority: prev } : t))
      setError(err.response?.data?.message || err.message)
    } finally {
      setUpdatingMap(m => { const copy = { ...m }; delete copy[taskId]; return copy })
    }
  }

  if (loading) return <p>Loading board...</p>
  if (error) return <p className="text-red-600">{error}</p>

  const cols = groupByPriority(tasks)

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {['high','medium','low'].map(key => (
        <div key={key} className="bg-card p-3 rounded-lg shadow-sm">
          <h3 className={`font-semibold mb-2 ${key==='high'?'text-red-600':key==='medium'?'text-yellow-600':'text-green-600'}`}>{key.toUpperCase()}</h3>
          <div className="min-h-[200px] space-y-3" onDragOver={onDragOver} onDrop={(e) => onDrop(e, key)}>
            {cols[key].map(t => (
              <div key={t._id} draggable onDragStart={(e) => onDragStart(e, t._id)} className={`p-3 rounded border ${t.status==='completed'?'opacity-80 line-through':''} bg-white dark:bg-gray-800`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-semibold">{t.title}</div>
                      <div className={`text-xs font-semibold px-2 py-0.5 rounded-full ${t.priority === 'high' ? 'bg-red-600 text-white' : t.priority === 'medium' ? 'bg-yellow-400 text-yellow-900' : 'bg-green-600 text-white'}`}>
                        {t.priority}
                      </div>
                    </div>
                    <div className="text-xs text-muted">Due: {t.dueDate ? new Date(t.dueDate).toLocaleString() : '—'}</div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button title="Edit" className="text-sm px-2 py-1 border rounded"><FiEdit /></button>
                    <button title="Delete" className="text-sm px-2 py-1 border rounded"><FiTrash2 /></button>
                  </div>
                </div>
                {updatingMap[t._id] && <div className="mt-2 text-xs text-muted">Updating...</div>}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
