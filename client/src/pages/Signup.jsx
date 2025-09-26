import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthProvider'
import { useNavigate } from 'react-router-dom'
import { FiUserPlus } from 'react-icons/fi'

export default function Signup() {
  const { signup } = useAuth()
  const { token } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      await signup({ username, email, password })
    } catch (err) {
      setMsg(err.response?.data?.message || err.message)
    }
  }

  useEffect(() => {
    if (token) navigate('/tasks')
  }, [token, navigate])

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-4">Create account</h2>
        <p className="text-sm text-gray-500 mb-6">Sign up to start managing tasks</p>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <input required className="border rounded px-3 py-2 focus:ring-2 focus:ring-green-200" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
          <input required className="border rounded px-3 py-2 focus:ring-2 focus:ring-green-200" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input required className="border rounded px-3 py-2 focus:ring-2 focus:ring-green-200" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="bg-indigo-600 hover:bg-indigo-700 transition text-white p-2 rounded mt-2 flex items-center justify-center gap-2"><FiUserPlus /> Signup</button>
          {msg && <p className="text-sm mt-2 text-red-600">{msg}</p>}
        </form>
      </div>
    </div>
  )
}
