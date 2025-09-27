import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout, { RequireAuth } from './App'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import TaskDetails from './pages/TaskDetails'
import AdminUsers from './pages/AdminUsers'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
      children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      { path: 'signup', element: <Signup /> },
      { path: 'tasks', element: <RequireAuth><Dashboard /></RequireAuth> },
      { path: 'tasks/:id', element: <RequireAuth><TaskDetails /></RequireAuth> }
      ,{ path: 'admin/users', element: <RequireAuth><AdminUsers /></RequireAuth> }
    ]
  }
], { future: { v7_startTransition: true } })

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} future={{ v7_startTransition: true }} />
  </React.StrictMode>
)
