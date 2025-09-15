import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState(null)
  const { login } = useContext(AuthContext)
  const nav = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    const res = login(username, password)
    if (res.ok) {
      nav('/')
    } else setErr(res.message)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={submit} className="w-full max-w-md bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-6">Sign in</h2>
        <label className="block mb-3">
          <div className="text-sm">Username</div>
          <input value={username} onChange={(e)=>setUsername(e.target.value)} className="mt-1 w-full border p-2 rounded" />
        </label>
        <label className="block mb-3">
          <div className="text-sm">Password</div>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="mt-1 w-full border p-2 rounded" />
        </label>
        {err && <div className="text-red-600 mb-2">{err}</div>}
        <button className="w-full py-2 rounded bg-indigo-600 text-white">Login</button>
        <p className="mt-4 text-sm text-gray-500">Password must be <strong>test123</strong> (mock)</p>
      </form>
    </div>
  )
}
