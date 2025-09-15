import React from 'react'

function MiniBar({ label, value, max=100 }){
  const pct = Math.round((value/max)*100)
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm mb-1"><div>{label}</div><div className="font-medium">{value}</div></div>
      <div className="w-full bg-gray-200 rounded h-3 overflow-hidden">
        <div className="h-3 rounded" style={{width: pct + '%', background: 'linear-gradient(90deg,#6366f1,#06b6d4)'}}></div>
      </div>
    </div>
  )
}

export default function Insights(){
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Insights</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-medium mb-2">Risk Breakdown</h3>
          <MiniBar label="High Risk Contracts" value={4} max={10} />
          <MiniBar label="Medium Risk Contracts" value={7} max={10} />
          <MiniBar label="Low Risk Contracts" value={3} max={10} />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-medium mb-2">Top Insights</h3>
          <ul className="space-y-3">
            <li className="p-3 border rounded flex justify-between items-center">
              <div>Liability cap excludes data breach costs.</div>
              <div className="text-sm font-semibold text-red-600">High</div>
            </li>
            <li className="p-3 border rounded flex justify-between items-center">
              <div>Auto-renewal requires 60 days notice.</div>
              <div className="text-sm font-semibold text-yellow-600">Medium</div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
