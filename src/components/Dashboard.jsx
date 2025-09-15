import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import ContractTable from './ContractTable'
import Filters from './Filters'
import Pagination from './Pagination'
import UploadModal from './UploadModal'
import { fetchContracts } from '../api/contracts'

export default function Dashboard() {
  const [contracts, setContracts] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [filters, setFilters] = useState({ q: '', status: '', risk: '' })
  const [page, setPage] = useState(1)

  const [uploadOpen, setUploadOpen] = useState(false)

  useEffect(()=>{
    setLoading(true)
    fetchContracts().then(data => {
      setContracts(data)
      setLoading(false)
    }).catch(err=>{ setError(err.message); setLoading(false) })
  }, [])

  const applyFilters = () => {
    if (!contracts) return []
    let list = contracts.slice()
    if (filters.q) {
      const q = filters.q.toLowerCase()
      list = list.filter(c => c.name.toLowerCase().includes(q) || c.parties.toLowerCase().includes(q))
    }
    if (filters.status) list = list.filter(c => c.status === filters.status)
    if (filters.risk) list = list.filter(c => c.risk === filters.risk)
    return list
  }

  const filtered = applyFilters()
  const perPage = 10
  const displayed = filtered.slice((page-1)*perPage, page*perPage)

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 min-h-screen bg-gray-50">
        <Topbar onUpload={()=>setUploadOpen(true)} />
        <main className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold">Contracts</h1>
            <Filters filters={filters} setFilters={setFilters} />
          </div>

          <div className="bg-white p-4 rounded shadow">
            {loading && <div>Loading...</div>}
            {error && <div className="text-red-600">{error}</div>}
            {!loading && !error && (!contracts || contracts.length === 0) && <div>No contracts yet</div>}
            {!loading && !error && contracts && contracts.length>0 && (
              <>
                <ContractTable data={displayed} />
                <div className="mt-4 flex items-center justify-between">
                  <Pagination page={page} setPage={setPage} total={filtered.length} />
                  <div className="text-sm text-gray-500">Showing {displayed.length} of {filtered.length} results</div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>

      <UploadModal open={uploadOpen} onClose={()=>setUploadOpen(false)} />
    </div>
  )
}
