import React, { useContext, useState, useRef, useEffect } from 'react'
import { AuthContext } from '../context/AuthContext'

export default function Topbar({ onUpload }) {
  const { user, logout } = useContext(AuthContext)
  const [open, setOpen] = useState(false)
  const ref = useRef()
  useEffect(()=>{
    const h = (e)=>{ if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    window.addEventListener('click', h)
    return ()=>window.removeEventListener('click', h)
  },[])

  return (
    <div className="flex items-center justify-between bg-white p-4 border-b">
      <div className="flex items-center gap-4">
        <button onClick={onUpload} className="px-3 py-1 bg-indigo-50 rounded">Upload</button>
      </div>
      <div className="relative" ref={ref}>
        <button onClick={()=>setOpen(o=>!o)} className="flex items-center gap-2 p-2 rounded hover:bg-gray-100">
          <div className="w-8 h-8 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-700 font-semibold">{user ? user.charAt(0).toUpperCase() : 'U'}</div>
          <div className="text-sm">{user}</div>
        </button>
        {open && (
          <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow z-10">
            <button onClick={logout} className="w-full text-left px-3 py-2 hover:bg-gray-50">Logout</button>
          </div>
        )}
      </div>
    </div>
  )
}
