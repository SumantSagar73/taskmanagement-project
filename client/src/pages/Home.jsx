import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  // Optional touch: if already logged in, redirect to /tasks
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) navigate('/tasks')
  }, [navigate])

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto text-center">
      <h1 className="text-3xl font-extrabold mb-2">Welcome to TaskManager</h1>
      <p className="text-gray-600 mb-6">A simple, elegant task manager. Create tasks, set priorities, and stay organized.</p>
      <div className="flex items-center justify-center gap-4">
        <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Login</Link>
        <Link to="/signup" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Signup</Link>
      </div>
    </div>
  )
}
