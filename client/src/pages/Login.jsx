import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthProvider'
import { useNavigate } from 'react-router-dom'
import { FiLogIn } from 'react-icons/fi'
import Card from '../components/shadcn/Card'
import Input from '../components/shadcn/Input'
import Button from '../components/shadcn/Button'
import Logo from '../components/Logo'
import { FiMail, FiLock } from 'react-icons/fi'

export default function Login() {
  const { login, token } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      await login({ email, password })
    } catch (err) {
      setMsg(err.response?.data?.message || err.message)
    }
  }

  useEffect(() => {
    if (token) navigate('/tasks')
  }, [token, navigate])

  return (
    <div className="max-w-lg mx-auto">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Welcome back</h2>
            <p className="text-sm text-muted">Log in to manage your tasks</p>
          </div>
          <div className="text-4xl font-extrabold text-primary">
            <Logo size={56} />
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 grid gap-4">
          <Input label="Email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} icon={<FiMail />} />
          <Input label="Password" required type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} icon={<FiLock />} />

          <div className="flex items-center justify-between gap-4">
            <Button type="submit" className="flex-1" variant="primary"><FiLogIn /> Login</Button>
            <Button type="button" className="flex-1" variant="ghost" onClick={() => { setEmail('demo@demo.com'); setPassword('password') }}>Demo</Button>
          </div>

          {msg && <p className="text-sm mt-2 text-red-600">{msg}</p>}
        </form>
      </Card>
    </div>
  )
}
