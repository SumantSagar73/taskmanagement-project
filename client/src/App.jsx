import React from 'react'
import { NavLink, Outlet, Navigate, Link } from 'react-router-dom'
import { FiLogOut, FiGrid, FiSun, FiMoon } from 'react-icons/fi'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import TaskDetails from './pages/TaskDetails'
import Logo from './components/Logo'
import PublicNav from './components/nav/PublicNav'
import AuthNav from './components/nav/AuthNav'
import AuthProvider, { useAuth } from './context/AuthProvider'
import ThemeProvider, { useTheme } from './context/ThemeProvider'

export function RequireAuth({ children }) {
  const { token } = useAuth()
  if (!token) return <Navigate to="/login" replace />
  return children
}

export default function AppLayout() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Shell />
      </ThemeProvider>
    </AuthProvider>
  )
}

function Shell() {
  const { token, logout } = useAuth()
  const { theme, toggle } = useTheme()

  return (
    <div className="min-h-screen text-text">
    <header className="bg-card/80 backdrop-blur sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <NavLink to="/" className="flex items-center gap-3">
              <div className="w-10 h-10">
                <Logo size={40} />
              </div>
              <div className="text-lg font-semibold">TaskManager</div>
            </NavLink>

          {token ? <AuthNav /> : <PublicNav />}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 fade-in">
        <Outlet />
      </main>
    </div>
  )
}
