import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'
import { FiTrash2, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export default function TaskList({ refreshKey = 0 }) {
  const [page, setPage] = useState(1)
  const [tasks, setTasks] = useState([])
  const [total, setTotal] = useState(0)
  const limit = 5
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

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
        <div className="text-sm text-gray-600">Page {page} of {lastPage}</div>
      </div>

      <ul className="space-y-3">
        {tasks.map(t => (
          <li key={t._id} className={`p-4 rounded-lg shadow-sm border ${t.priority === 'high' ? 'border-red-500' : t.priority === 'medium' ? 'border-yellow-400' : 'border-green-500'} ${t.status === 'completed' ? 'bg-green-50 border-green-300' : 'bg-white'}`}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="flex items-start gap-4 flex-1">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <Link to={`/tasks/${t._id}`} className={`text-lg font-semibold hover:underline ${t.status === 'completed' ? 'line-through text-gray-500' : ''}`}>{t.title}</Link>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${t.priority === 'high' ? 'bg-red-600 text-white' : t.priority === 'medium' ? 'bg-yellow-400 text-yellow-900' : 'bg-green-600 text-white'} ${t.status === 'completed' ? 'opacity-80' : ''}`}>
                      {t.priority}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">Due: {t.dueDate ? new Date(t.dueDate).toLocaleString() : '—'}</div>
                </div>

                <div className="flex flex-col gap-2">
                  <select value={t.status} onChange={async (e) => { const newStatus = e.target.value; try { await api.patch(`/api/tasks/${t._id}/status`, { status: newStatus }); fetch(); } catch (err) { console.error('Status update failed', err); setError(err.response?.data?.message || err.message); } }} className="border rounded px-2 py-1 bg-white"> <option value="pending">pending</option><option value="completed">completed</option></select>
                  <select value={t.priority} onChange={async (e) => { const newPriority = e.target.value; try { await api.patch(`/api/tasks/${t._id}/priority`, { priority: newPriority }); fetch(); } catch (err) { console.error('Priority update failed', err); setError(err.response?.data?.message || err.message); } }} className="border rounded px-2 py-1 bg-white"> <option value="low">low</option><option value="medium">medium</option><option value="high">high</option></select>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-sm">
                  <span className={`px-2 py-1 rounded ${t.status === 'completed' ? 'bg-green-600 text-white' : 'bg-yellow-400 text-yellow-900'}`}>
                    {t.status}
                  </span>
                </div>
                <button onClick={async (e) => { e.preventDefault(); const ok = window.confirm('Delete this task?'); if (!ok) return; try { setDeletingId(t._id); await api.delete(`/api/tasks/${t._id}`); fetch(); } catch (err) { console.error('Delete failed', err); setError(err.response?.data?.message || err.message); } finally { setDeletingId(null); } }} disabled={deletingId === t._id} className="flex items-center gap-2 text-sm text-red-600 px-3 py-1 border rounded hover:bg-red-50">{deletingId === t._id ? 'Deleting...' : <><FiTrash2 /> Delete</>}</button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-2 mt-6">
  <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 flex items-center gap-2"><FiChevronLeft /> Prev</button>
        <div className="text-sm text-gray-600">Showing {tasks.length} of {total}</div>
  <button onClick={() => setPage(p => Math.min(lastPage, p+1))} disabled={page===lastPage} className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200 flex items-center gap-2">Next <FiChevronRight /></button>
      </div>
    </div>
  )
}
