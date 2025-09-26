import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import TaskForm from '../components/TaskForm'
import { useNavigate } from 'react-router-dom'

export default function TaskDetails() {
  const { id } = useParams()
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  async function fetch() {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get(`/api/tasks/${id}`)
      setTask(res.data)
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <p>Loading task...</p>
  if (error) return <p className="text-red-600">{error}</p>
  if (!task) return <p>No task found</p>

  const navigate = useNavigate()

  const onSuccess = (updated) => {
    // refresh local data
    setTask(updated)
    // navigate back to dashboard optionally
    // navigate('/dashboard')
  }

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow p-4 sticky top-20">
            <h2 className="font-semibold mb-2">Edit Task</h2>
            <TaskForm taskId={id} initial={task} onSuccess={onSuccess} onCancel={() => navigate('/dashboard')} />
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl shadow">
            <h1 className="text-2xl font-bold mb-2">{task.title}</h1>
            <div className="text-sm text-gray-600 mb-4">Due: {task.dueDate ? new Date(task.dueDate).toLocaleString() : '—'}</div>
            <div className="mb-2"><strong>Status:</strong> {task.status}</div>
            <div className="mb-2"><strong>Priority:</strong> {task.priority}</div>
            <div className="mb-2"><strong>Description:</strong>
              <div className="mt-1 whitespace-pre-wrap">{task.description || '—'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
