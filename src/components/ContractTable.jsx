import React from 'react'
import { Link } from 'react-router-dom'
import { formatDate } from '../utils/helpers'

export default function ContractTable({ data }) {
  if (!data) return null
  return (
    <table className="min-w-full bg-white">
      <thead>
        <tr className="text-left border-b">
          <th className="p-3">Name</th>
          <th className="p-3">Parties</th>
          <th className="p-3">Expiry</th>
          <th className="p-3">Status</th>
          <th className="p-3">Risk</th>
        </tr>
      </thead>
      <tbody>
        {data.map(c => (
          <tr key={c.id} className="border-b hover:bg-gray-50">
            <td className="p-3"><Link to={`/contracts/${c.id}`} className="text-indigo-600">{c.name}</Link></td>
            <td className="p-3">{c.parties}</td>
            <td className="p-3">{formatDate(c.expiry)}</td>
            <td className="p-3">{c.status}</td>
            <td className="p-3">{c.risk}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
