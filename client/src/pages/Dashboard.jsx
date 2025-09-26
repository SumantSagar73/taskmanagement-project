import React from 'react'
import { useAuth } from '../context/AuthProvider'
import TaskList from '../components/TaskList'
import TaskForm from '../components/TaskForm'
import { useState } from 'react'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const [refreshKey, setRefreshKey] = useState(0)
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="text-sm text-gray-600">Welcome, {user?.username || 'user'}!</div>
        </div>
        <div>
          <button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded">Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <div className="bg-white rounded-xl shadow-lg p-4">
              <h2 className="font-semibold mb-2">Create Task</h2>
              <TaskForm onSuccess={() => setRefreshKey(k => k + 1)} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <TaskList refreshKey={refreshKey} />
          </div>
        </div>
      </div>
    </div>
  )
}
