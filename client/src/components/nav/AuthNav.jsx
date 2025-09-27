import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiGrid, FiLogOut } from 'react-icons/fi'
import Button from '../shadcn/Button'
import { useAuth } from '../../context/AuthProvider'
import { useTheme } from '../../context/ThemeProvider'
import { FiSun, FiMoon } from 'react-icons/fi'

export default function AuthNav() {
  const { logout, user } = useAuth()
  const { theme, toggle } = useTheme()

  return (
    <nav className="flex items-center gap-4 w-full">
      <div className="ml-auto flex items-center gap-3">
        <button onClick={toggle} aria-label="Toggle theme" title="Toggle theme" className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition">
          {theme === 'dark' ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-indigo-400" />}
        </button>

        <NavLink to="/tasks" className={({isActive}) => `flex items-center gap-2 text-lg px-4 py-2 rounded ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'text-muted hover:text-text'}`}>
          <FiGrid /> <span>Dashboard</span>
        </NavLink>

        {user?.role === 'admin' && (
          <NavLink to="/admin/users" className={({isActive}) => `flex items-center gap-2 text-lg px-4 py-2 rounded ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'text-muted hover:text-text'}`}>
            <span>Admin</span>
          </NavLink>
        )}

        <button onClick={logout} className="flex items-center gap-2 text-base text-red-600 px-3 py-1 rounded hover:bg-red-50">
          <FiLogOut /> <span>Logout</span>
        </button>
      </div>
    </nav>
  )
}
