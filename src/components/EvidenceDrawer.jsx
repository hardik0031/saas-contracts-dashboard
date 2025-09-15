import React from 'react'
export default function EvidenceDrawer({ open, onClose, evidence }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 flex">
      <div className="w-1/3 bg-white p-4 border-l overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-semibold">Evidence</h4>
          <button onClick={onClose}>Close</button>
        </div>
        <ul className="space-y-3">
          {evidence.map((e,i) => (
            <li key={i} className="p-3 border rounded">
              <div className="font-medium">{e.source}</div>
              <div className="text-sm text-gray-700">{e.snippet}</div>
              <div className="text-xs mt-1">Relevance: {(e.relevance*100).toFixed(0)}%</div>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex-1" onClick={onClose}></div>
    </div>
  )
}
