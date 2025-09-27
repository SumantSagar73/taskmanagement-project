import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthProvider'

export default function AdminUsers() {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'user' })

  useEffect(() => { fetchUsers() }, [])

  async function fetchUsers() {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get('/api/admin/users')
      setUsers(res.data.users || [])
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally { setLoading(false) }
  }

  async function createUser(e) {
    e.preventDefault()
    try {
      const res = await api.post('/api/admin/users', form)
      setForm({ username: '', email: '', password: '', role: 'user' })
      fetchUsers()
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  async function deleteUser(id) {
    if (!window.confirm('Delete user?')) return
    try {
      await api.delete('/api/admin/users/' + id)
      fetchUsers()
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  async function setRole(id, role) {
    try {
      await api.patch('/api/admin/users/' + id + '/role', { role })
      fetchUsers()
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Admin - Users</h2>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <form onSubmit={createUser} className="mb-4 grid grid-cols-1 md:grid-cols-4 gap-2">
        <input required placeholder="username" value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))} className="border px-2 py-1" />
        <input required placeholder="email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="border px-2 py-1" />
        <input required placeholder="password" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} className="border px-2 py-1" />
        <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} className="border px-2 py-1">
          <option value="user">user</option>
          <option value="admin">admin</option>
        </select>
        <div className="md:col-span-4">
          <button className="px-3 py-1 bg-card border rounded">Create user</button>
        </div>
      </form>

      <div className="space-y-2">
        {loading ? <p>Loading users...</p> : users.map(u => (
          <div key={u._id} className="flex items-center justify-between p-2 border rounded">
            <div>
              <div className="font-semibold">{u.username} <span className="text-xs text-muted">({u.role})</span></div>
              <div className="text-sm text-muted">{u.email}</div>
            </div>
            <div className="flex items-center gap-2">
              {u.role !== 'admin' ? (
                <button onClick={() => setRole(u._id, 'admin')} className="text-sm px-2 py-1 border rounded bg-green-50 dark:bg-green-700 dark:text-white">Promote</button>
              ) : (
                <button onClick={() => setRole(u._id, 'user')} className="text-sm px-2 py-1 border rounded bg-yellow-50 dark:bg-yellow-700 dark:text-white">Demote</button>
              )}
              <button
                onClick={() => deleteUser(u._id)}
                className={`text-sm px-2 py-1 border rounded ${u.role === 'admin' || (user && user.id === u._id) ? 'opacity-40 cursor-not-allowed' : 'text-red-600 hover:bg-red-50 dark:hover:bg-red-700 dark:text-red-300'}`}
                disabled={u.role === 'admin' || (user && user.id === u._id)}
              >Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
