import React from 'react'
export default function Pagination({ page, setPage, total }) {
  const totalPages = Math.max(1, Math.ceil(total / 10))
  return (
    <div className="flex items-center gap-2">
      <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-2 py-1 border rounded">Prev</button>
      <div>Page {page} / {totalPages}</div>
      <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)} className="px-2 py-1 border rounded">Next</button>
    </div>
  )
}
