import React from 'react'

const rows = [
  { id: 'r1', title: 'Q1 Risk Report', date: '2025-03-31', owner: 'Alice' },
  { id: 'r2', title: 'Contract Compliance - July', date: '2025-07-10', owner: 'Bob' },
]

export default function Reports(){
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Reports</h1>
      <div className="bg-white p-4 rounded shadow">
        <table className="min-w-full">
          <thead><tr className="text-left border-b"><th className="p-2">Title</th><th className="p-2">Date</th><th className="p-2">Owner</th></tr></thead>
          <tbody>
            {rows.map(r=>(
              <tr key={r.id} className="hover:bg-gray-50 border-b">
                <td className="p-2">{r.title}</td>
                <td className="p-2">{r.date}</td>
                <td className="p-2">{r.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
