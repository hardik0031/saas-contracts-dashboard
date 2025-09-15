import React from 'react'
export default function ClauseCard({ clause }) {
  return (
    <div className="p-4 border rounded">
      <div className="font-semibold">{clause.title}</div>
      <div className="text-sm text-gray-600">{clause.summary}</div>
      <div className="text-xs mt-2">Confidence: {(clause.confidence*100).toFixed(0)}%</div>
    </div>
  )
}
