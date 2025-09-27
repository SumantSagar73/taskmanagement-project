import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import TaskForm from '../components/TaskForm'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'

export default function TaskDetails() {
  const { id } = useParams()
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [users, setUsers] = useState([])
  const [assigning, setAssigning] = useState(false)
  const [selectedUser, setSelectedUser] = useState('')
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    fetch()
    // fetch users for assign dropdown if admin; re-run when user role changes
    if (user?.role === 'admin') fetchUsers()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, user?.role])

  async function fetchUsers() {
    try {
      const res = await api.get('/api/admin/users')
      setUsers(res.data.users || [])
    } catch (err) {
      // ignore
    }
  }

  async function fetch() {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get(`/api/tasks/${id}`)
      setTask(res.data)
      // if task already has assignedUser, preselect in the assign dropdown
      try { setSelectedUser(res.data.assignedUser ? (res.data.assignedUser._id || res.data.assignedUser) : '') } catch (e) { setSelectedUser('') }
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <p>Loading task...</p>
  if (error) return <p className="text-red-600">{error}</p>
  if (!task) return <p>No task found</p>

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
          <div className="bg-card rounded-xl shadow p-4 sticky top-20">
            <h2 className="font-semibold mb-2">Edit Task</h2>
            <TaskForm taskId={id} initial={task} onSuccess={onSuccess} onCancel={() => navigate('/tasks')} />
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="bg-card p-6 rounded-xl shadow">
            <h1 className="text-2xl font-bold mb-2">{task.title}</h1>
            <div className="text-sm text-muted mb-4">Due: {task.dueDate ? new Date(task.dueDate).toLocaleString() : '—'}</div>
            <div className="mb-2"><strong>Status:</strong> {task.status}</div>
            <div className="mb-2"><strong>Priority:</strong> {task.priority}</div>
            <div className="mb-2"><strong>Assigned to:</strong> {task.assignedUser ? (task.assignedUser.username || task.assignedUser.email) : 'Unassigned'}</div>
            <div className="mb-2"><strong>Description:</strong>
              <div className="mt-1 whitespace-pre-wrap">{task.description || '—'}</div>
            </div>
            {user?.role === 'admin' && (
              <div className="mt-4 p-4 border rounded">
                <h3 className="font-semibold mb-2">Assign Task</h3>
                <div className="flex items-center gap-2">
                  <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)} className="border px-2 py-1">
                    <option value="">-- Select user --</option>
                    {users.map(u => <option key={u._id} value={u._id}>{u.username} ({u.email})</option>)}
                  </select>
                  <button disabled={!selectedUser || assigning} onClick={async () => {
                    setAssigning(true)
                    try {
                      await api.patch(`/api/admin/tasks/${id}/assign`, { userId: selectedUser })
                      fetch()
                    } catch (err) {
                      setError(err.response?.data?.message || err.message)
                    } finally { setAssigning(false) }
                  }} className="px-3 py-1 border rounded bg-card hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50">Assign</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
