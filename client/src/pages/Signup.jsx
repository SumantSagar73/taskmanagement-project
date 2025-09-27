import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthProvider'
import { useNavigate } from 'react-router-dom'
import { FiUserPlus } from 'react-icons/fi'
import Card from '../components/shadcn/Card'
import Input from '../components/shadcn/Input'
import Button from '../components/shadcn/Button'
import Logo from '../components/Logo'
import { FiUser, FiMail, FiLock } from 'react-icons/fi'

export default function Signup() {
  const { signup, token } = useAuth()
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
    <div className="max-w-lg mx-auto">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Create account</h2>
            <p className="text-sm text-muted">Sign up to start managing tasks</p>
          </div>
          <div className="text-4xl font-extrabold text-primary">
            <Logo size={56} />
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 grid gap-4">
          <Input label="Username" required placeholder="Your name" value={username} onChange={e => setUsername(e.target.value)} icon={<FiUser />} />
          <Input label="Email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} icon={<FiMail />} />
          <Input label="Password" required type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} icon={<FiLock />} />

          <div className="flex items-center gap-4">
            <Button type="submit" variant="primary" className="flex-1"><FiUserPlus /> Signup</Button>
            <Button type="button" variant="ghost" className="flex-1" onClick={() => { setUsername('demo'); setEmail('demo@demo.com'); setPassword('password') }}>Fill demo</Button>
          </div>

          {msg && <p className="text-sm mt-2 text-red-600">{msg}</p>}
        </form>
      </Card>
    </div>
  )
}
