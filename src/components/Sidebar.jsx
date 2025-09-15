import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const items = [
    {to:'/', label:'Contracts'},
    {to:'/insights', label:'Insights'},
    {to:'/reports', label:'Reports'},
    {to:'/settings', label:'Settings'},
  ]
  return (
    <aside className="w-64 bg-white border-r p-6 h-screen sticky top-0">
      <div className="font-bold text-xl mb-6">Contracts UI</div>
      <nav className="space-y-2">
        {items.map(i => (
          <NavLink key={i.to} to={i.to} className={({isActive}) => 'block px-3 py-2 rounded ' + (isActive? 'bg-indigo-50 text-indigo-600' : 'hover:bg-gray-100')}>{i.label}</NavLink>
        ))}
      </nav>
    </aside>
  )
}
