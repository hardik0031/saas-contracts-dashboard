import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'

export default function Settings(){
  const { user } = useContext(AuthContext)
  const [email, setEmail] = useState('user@example.com')
  const [theme, setTheme] = useState('light')

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Settings</h1>
      <div className="bg-white p-4 rounded shadow max-w-md">
        <div className="mb-4">
          <label className="block text-sm text-gray-600">Username</label>
          <div className="font-medium">{user}</div>
        </div>
        <div className="mb-4">
          <label className="block text-sm text-gray-600">Email</label>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-2">Theme</label>
          <select value={theme} onChange={(e)=>setTheme(e.target.value)} className="border p-2 rounded">
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
      </div>
    </div>
  )
}
