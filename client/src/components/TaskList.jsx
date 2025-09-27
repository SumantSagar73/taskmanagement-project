import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'
import { FiTrash2, FiChevronLeft, FiChevronRight, FiEdit, FiCheckCircle, FiClock, FiPause } from 'react-icons/fi'
import TaskForm from './TaskForm'
import KanbanBoard from './KanbanBoard'

export default function TaskList({ refreshKey = 0 }) {
  const [view, setView] = useState('list') // 'list' | 'kanban'
  const [page, setPage] = useState(1)
  const [tasks, setTasks] = useState([])
  const [total, setTotal] = useState(0)
  const limit = 5
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [updatingMap, setUpdatingMap] = useState({})

  useEffect(() => {
    // Avoid fetching if no token present (prevents 401 noisy calls)
    try {
      const t = localStorage.getItem('token')
      if (!t) {
        setLoading(false)
        setTasks([])
        setTotal(0)
        return
      }
    } catch (e) {
      // ignore and proceed
    }
    fetch()
    // re-fetch when refreshKey changes (e.g., after create)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, refreshKey])

  async function fetch() {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get(`/api/tasks?page=${page}&limit=${limit}`)
      setTasks(res.data.tasks)
      setTotal(res.data.total)
    } catch (err) {
      const status = err.response?.status
      const msg = err.response?.data?.message || err.message
      setError(status ? `${status}: ${msg}` : msg)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <p>Loading tasks...</p>
  if (error) return <p className="text-red-600">{error}</p>

  const lastPage = Math.ceil(total / limit) || 1

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Your Tasks</h2>
        <div className="flex items-center gap-3">
          <div className="text-sm text-muted">Page {page} of {lastPage}</div>
          <div className="flex items-center gap-2">
            <button onClick={() => setView('list')} className={`px-3 py-1 border rounded ${view==='list'?'bg-gray-100 dark:bg-gray-700':''}`}>List</button>
            <button onClick={() => setView('kanban')} className={`px-3 py-1 border rounded ${view==='kanban'?'bg-gray-100 dark:bg-gray-700':''}`}>Kanban</button>
          </div>
        </div>
      </div>

      {view === 'kanban' ? (
        <KanbanBoard onRefresh={() => fetch()} />
      ) : (
      <ul className="space-y-3">
        {tasks.map(t => (
          <li key={t._id} className={`relative p-4 rounded-lg shadow-sm border ${t.priority === 'high' ? 'border-red-500' : t.priority === 'medium' ? 'border-yellow-400' : 'border-green-500'} ${t.status === 'completed' ? 'bg-green-50 border-green-300 dark:bg-green-900 dark:border-green-700' : 'bg-card'} fade-in hover:shadow-md hover:-translate-y-0.5 transition-transform` }>
            {/* status icon overlay top-right: moved further out so it doesn't touch the card border */}
            <div className="absolute -top-4 -right-6 z-10">
              {t.status === 'completed' ? (
                <div role="img" aria-label={`Status: ${t.status}`} title="completed" className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center shadow-lg ring-2 ring-white dark:ring-gray-900">
                  <FiCheckCircle />
                  <span className="sr-only">Status: {t.status}</span>
                </div>
              ) : t.status === 'on-hold' ? (
                <div role="img" aria-label={`Status: ${t.status}`} title="on-hold" className="w-9 h-9 rounded-full bg-gray-500 text-white flex items-center justify-center shadow-lg ring-2 ring-white dark:ring-gray-900">
                  <FiPause />
                  <span className="sr-only">Status: {t.status}</span>
                </div>
              ) : (
                <div role="img" aria-label={`Status: ${t.status}`} title="pending" className="w-9 h-9 rounded-full bg-yellow-400 text-yellow-900 flex items-center justify-center shadow-lg ring-2 ring-white dark:ring-gray-900">
                  <FiClock />
                  <span className="sr-only">Status: {t.status}</span>
                </div>
              )}
            </div>
            {editingId === t._id ? (
              <TaskForm
                taskId={t._id}
                initial={t}
                onSuccess={(updated) => { setEditingId(null); fetch(); }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="flex items-start gap-4 flex-1">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <Link to={`/tasks/${t._id}`} className={`text-lg font-semibold hover:underline ${t.status === 'completed' ? 'line-through text-muted' : ''}`}>{t.title}</Link>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${t.priority === 'high' ? 'bg-red-600 text-white' : t.priority === 'medium' ? 'bg-yellow-400 text-yellow-900' : 'bg-green-600 text-white'} ${t.status === 'completed' ? 'opacity-80 dark:opacity-70' : ''}`}>
                      {t.priority}
                    </span>
                  </div>
                  <div className="text-sm text-muted mt-1">Due: {t.dueDate ? new Date(t.dueDate).toLocaleString() : '—'}</div>
                  <div className="text-sm text-muted mt-1">Assigned to: {t.assignedUser ? (t.assignedUser.username || t.assignedUser.email) : 'Unassigned'}</div>
                </div>

                <div className="flex flex-col gap-2">
                  <select
                    value={t.status}
                    disabled={!!updatingMap[t._id]}
                    onChange={async (e) => {
                      const newStatus = e.target.value
                      const prev = t.status
                      // optimistic update
                      setTasks(prevTasks => prevTasks.map(x => x._id === t._id ? { ...x, status: newStatus } : x))
                      setUpdatingMap(m => ({ ...m, [t._id]: true }))
                      setError(null)
                      try {
                        await api.patch(`/api/tasks/${t._id}/status`, { status: newStatus })
                      } catch (err) {
                        // rollback
                        console.error('Status update failed', err)
                        setTasks(prevTasks => prevTasks.map(x => x._id === t._id ? { ...x, status: prev } : x))
                        setError(err.response?.data?.message || err.message)
                      } finally {
                        setUpdatingMap(m => { const copy = { ...m }; delete copy[t._id]; return copy })
                      }
                    }}
                    className="border rounded px-2 py-1 bg-card"
                  >
                    <option value="pending">pending</option>
                    <option value="on-hold">on-hold</option>
                    <option value="completed">completed</option>
                  </select>

                  <select
                    value={t.priority}
                    disabled={!!updatingMap[t._id]}
                    onChange={async (e) => {
                      const newPriority = e.target.value
                      const prev = t.priority
                      setTasks(prevTasks => prevTasks.map(x => x._id === t._id ? { ...x, priority: newPriority } : x))
                      setUpdatingMap(m => ({ ...m, [t._id]: true }))
                      setError(null)
                      try {
                        await api.patch(`/api/tasks/${t._id}/priority`, { priority: newPriority })
                      } catch (err) {
                        console.error('Priority update failed', err)
                        setTasks(prevTasks => prevTasks.map(x => x._id === t._id ? { ...x, priority: prev } : x))
                        setError(err.response?.data?.message || err.message)
                      } finally {
                        setUpdatingMap(m => { const copy = { ...m }; delete copy[t._id]; return copy })
                      }
                    }}
                    className="border rounded px-2 py-1 bg-card"
                  >
                    <option value="low">low</option>
                    <option value="medium">medium</option>
                    <option value="high">high</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3">
                  <div className="flex flex-col gap-2">
                  <button onClick={() => setEditingId(t._id)} className="flex items-center gap-2 text-sm px-3 py-1 border rounded hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white"><FiEdit /> Edit</button>
                  <button onClick={async (e) => { e.preventDefault(); const ok = window.confirm('Delete this task?'); if (!ok) return; try { setDeletingId(t._id); await api.delete(`/api/tasks/${t._id}`); fetch(); } catch (err) { console.error('Delete failed', err); setError(err.response?.data?.message || err.message); } finally { setDeletingId(null); } }} disabled={deletingId === t._id} className="flex items-center gap-2 text-sm text-red-600 px-3 py-1 border rounded hover:bg-red-50 dark:hover:bg-red-700 dark:text-red-300">{deletingId === t._id ? 'Deleting...' : <><FiTrash2 /> Delete</>}</button>
                </div>
              </div>
            </div>
            )}
          </li>
        ))}
  </ul>
  )}

  <div className="flex items-center justify-between gap-2 mt-6">
  <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1} className="px-3 py-1 bg-card border rounded hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 transition"><FiChevronLeft /> Prev</button>
  <div className="text-sm text-muted">Showing {tasks.length} of {total}</div>
  <button onClick={() => setPage(p => Math.min(lastPage, p+1))} disabled={page===lastPage} className="px-3 py-1 bg-card border rounded hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 transition">Next <FiChevronRight /></button>
      </div>
    </div>
  )
}
