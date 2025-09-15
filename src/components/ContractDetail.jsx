import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchContractById } from '../api/contracts'
import ClauseCard from './ClauseCard'
import EvidenceDrawer from './EvidenceDrawer'
import { formatDate } from '../utils/helpers'

export default function ContractDetail() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [evidenceOpen, setEvidenceOpen] = useState(false)

  useEffect(()=>{
    setLoading(true)
    fetchContractById(id).then(d=>{ setData(d); setLoading(false) }).catch(e=>{ setError(e.message); setLoading(false) })
  }, [id])

  if (loading) return <div className="p-6">Loading...</div>
  if (error) return <div className="p-6 text-red-600">{error}</div>

  return (
    <div className="p-6">
      <div className="mb-4"><Link to="/" className="text-indigo-600">&larr; back</Link></div>
      <div className="bg-white p-6 rounded shadow">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-semibold">{data.name}</h2>
            <div className="text-sm text-gray-600">{data.parties}</div>
          </div>
          <div className="text-right">
            <div>Start: {formatDate(data.start)}</div>
            <div>Expiry: {formatDate(data.expiry)}</div>
            <div>Status: {data.status}</div>
            <div>Risk: {data.risk}</div>
          </div>
        </div>

        <section className="mt-6">
          <h3 className="font-semibold mb-2">Clauses</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.clauses.map((c, idx) => <ClauseCard key={idx} clause={c} />)}
          </div>
        </section>

        <section className="mt-6">
          <h3 className="font-semibold mb-2">AI Insights</h3>
          <ul className="space-y-2">
            {data.insights.map((i, idx) => (
              <li key={idx} className="p-3 border rounded flex justify-between items-center">
                <div>{i.message}</div>
                <div className="text-sm font-medium">{i.risk}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6">
          <h3 className="font-semibold mb-2">Evidence</h3>
          <button onClick={()=>setEvidenceOpen(true)} className="px-3 py-1 border rounded">Open evidence</button>
        </section>
      </div>

      <EvidenceDrawer open={evidenceOpen} onClose={()=>setEvidenceOpen(false)} evidence={data.evidence} />
    </div>
  )
}
