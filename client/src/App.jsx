import React from 'react'
import { Routes, Route, Link, Outlet, Navigate } from 'react-router-dom'
import { FiLogOut, FiGrid } from 'react-icons/fi'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import TaskDetails from './pages/TaskDetails'
import AuthProvider, { useAuth } from './context/AuthProvider'

export function RequireAuth({ children }) {
  const { token } = useAuth()
  if (!token) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  )
}

function Shell() {
  const { token, logout } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 text-gray-900">
      <header className="bg-white/60 backdrop-blur sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">TM</div>
            <div className="text-lg font-semibold">TaskManager</div>
          </Link>

          <nav className="flex items-center gap-4">
            {/* When unauthenticated: show Login / Signup */}
            {!token && (
              <>
                <Link to="/login" className="text-sm text-blue-600 hover:underline">Login</Link>
                <Link to="/signup" className="text-sm text-green-600 hover:underline">Signup</Link>
              </>
            )}

            {/* When authenticated: show Dashboard / Logout */}
            {token && (
              <>
                <Link to="/tasks" className="flex items-center gap-2 text-sm hover:underline">
                  <FiGrid /> <span>Dashboard</span>
                </Link>
                <button onClick={logout} className="flex items-center gap-2 text-sm text-red-600 hover:underline">
                  <FiLogOut /> <span>Logout</span>
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
