import React, { useEffect, useState, useRef } from 'react'
import { FiSave, FiX } from 'react-icons/fi'
import api from '../services/api'

function isoToLocalInput(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const pad = n => String(n).padStart(2, '0')
  const YYYY = d.getFullYear()
  const MM = pad(d.getMonth() + 1)
  const DD = pad(d.getDate())
  const HH = pad(d.getHours())
  const mm = pad(d.getMinutes())
  return `${YYYY}-${MM}-${DD}T${HH}:${mm}`
}

function localInputToIso(val) {
  if (!val) return null
  const d = new Date(val)
  return d.toISOString()
}

export default function TaskForm({ taskId = null, initial = null, onSuccess = () => {}, onCancel = () => {} }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [description, setDescription] = useState(initial?.description || '')
  const [dueDate, setDueDate] = useState(initial?.dueDate ? isoToLocalInput(initial.dueDate) : '')
  const [priority, setPriority] = useState(initial?.priority || 'low')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [toast, setToast] = useState('')
  const titleRef = useRef(null)

  useEffect(() => {
    setTitle(initial?.title || '')
    setDescription(initial?.description || '')
    setDueDate(initial?.dueDate ? isoToLocalInput(initial.dueDate) : '')
    setPriority(initial?.priority || 'low')
  }, [initial])

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = {
        title,
        description,
        dueDate: localInputToIso(dueDate),
        priority
      }
      let res
      if (taskId) {
        res = await api.put(`/api/tasks/${taskId}`, payload)
      } else {
        res = await api.post('/api/tasks', payload)
        // clear fields after successful create
        setTitle('')
        setDescription('')
        setDueDate('')
        setPriority('low')
        setToast('Task created')
        setTimeout(() => setToast(''), 2500)
        try { titleRef.current?.focus() } catch (e) {}
      }
      onSuccess(res.data)
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="mb-4">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input ref={titleRef} required className="w-full border rounded px-3 py-2 focus:ring-4 focus:ring-indigo-400 bg-card text-text" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea className="w-full border rounded px-3 py-2 h-28 resize-y bg-card text-text" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-end">
          <div>
            <label className="block text-sm font-medium mb-1">Due date & time</label>
            <input
              type="datetime-local"
              className="w-full border rounded px-3 py-3 bg-card text-text text-sm md:text-base"
              value={dueDate}
              onChange={e=>setDueDate(e.target.value)}
            />
            {dueDate && (
              <div className="text-sm text-muted mt-1">Due: {new Date(dueDate).toLocaleString()}</div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Priority</label>
            <select className="w-full border rounded px-3 py-2 bg-card text-text" value={priority} onChange={e=>setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        {error && <div className="text-red-600">{error}</div>}
        <div className="flex gap-2 mt-2">
          <button type="submit" disabled={loading} className="bg-primary hover:opacity-90 text-white px-4 py-2 rounded shadow flex items-center gap-2">{taskId ? <><FiSave /> Save</> : <><FiSave /> Create</>}</button>
          <button type="button" onClick={onCancel} className="bg-card border px-3 py-2 rounded flex items-center gap-2 text-muted"><FiX /> Cancel</button>
        </div>
      </div>
      {toast && (
        <div className="fixed bottom-6 right-6 bg-primary text-white px-4 py-2 rounded shadow-lg">{toast}</div>
      )}
    </form>
  )
}
