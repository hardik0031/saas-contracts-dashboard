import React from 'react'
export default function Filters({ filters, setFilters }) {
  return (
    <div className="flex gap-4 items-center">
      <input
        placeholder="Search name or parties"
        value={filters.q}
        onChange={(e)=>setFilters(f => ({...f, q: e.target.value}))}
        className="border p-2 rounded w-64"
      />

      <select value={filters.status} onChange={(e)=>setFilters(f=>({...f, status: e.target.value}))} className="border p-2 rounded">
        <option value="">All Status</option>
        <option>Active</option>
        <option>Expired</option>
        <option>Renewal Due</option>
      </select>

      <select value={filters.risk} onChange={(e)=>setFilters(f=>({...f, risk: e.target.value}))} className="border p-2 rounded">
        <option value="">All Risk</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
    </div>
  )
}
