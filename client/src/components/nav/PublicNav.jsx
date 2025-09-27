import React from 'react'
import { NavLink } from 'react-router-dom'
import Button from '../shadcn/Button'
import { useTheme } from '../../context/ThemeProvider'
import { FiSun, FiMoon } from 'react-icons/fi'

export default function PublicNav() {
  const { theme, toggle } = useTheme()

  return (
    <nav className="flex items-center gap-4 w-full">
      <div className="ml-auto flex items-center gap-3">
        <button onClick={toggle} aria-label="Toggle theme" title="Toggle theme" className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition">
          {theme === 'dark' ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-indigo-400" />}
        </button>

        <NavLink to="/login" className={({isActive}) => `text-base md:text-lg px-4 py-2 rounded ${isActive ? 'bg-primary/10 text-primary font-semibold' : 'text-muted hover:text-text'}`}>
          Login
        </NavLink>

        <NavLink to="/signup" className={({isActive}) => `px-0`}> 
          <Button variant="primary" className="px-4 py-2 text-base md:text-lg">Signup</Button>
        </NavLink>
      </div>
    </nav>
  )
}
