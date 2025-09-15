import React, { useState } from 'react'
export default function UploadModal({ open, onClose }) {
  const [files, setFiles] = useState([])
  const onDrop = async (e) => {
    e.preventDefault()
    const list = Array.from(e.dataTransfer.files)
    simulateUpload(list)
  }
  const onBrowse = (e) => {
    const list = Array.from(e.target.files)
    simulateUpload(list)
  }
  const simulateUpload = (list) => {
    const tracked = list.map(f => ({ name: f.name, status: 'Uploading' }))
    setFiles(prev => [...prev, ...tracked])
    tracked.forEach((t, i) => {
      setTimeout(()=>{
        setFiles(prev => prev.map(p => p.name === t.name ? { ...p, status: 'Success' } : p))
      }, 1000 + Math.random()*2000)
    })
  }
  if (!open) return null
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-2/3 p-6 rounded">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg">Upload files</h3>
          <button onClick={onClose} className="text-gray-600">Close</button>
        </div>
        <div onDrop={onDrop} onDragOver={(e)=>e.preventDefault()} className="border-dashed border-2 border-gray-300 p-8 text-center mb-4">
          Drag & drop files here, or <label className="text-indigo-600 underline cursor-pointer">browse<input type="file" onChange={onBrowse} className="hidden" multiple /></label>
        </div>
        <div>
          <h4 className="font-medium mb-2">Files</h4>
          <ul>
            {files.map(f => (
              <li key={f.name} className="py-1">{f.name} — {f.status}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
