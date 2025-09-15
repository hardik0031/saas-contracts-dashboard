import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import ContractDetail from './components/ContractDetail'
import Insights from './pages/Insights'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import { AuthContext } from './context/AuthContext'

export default function App() {
  const { jwt } = useContext(AuthContext)

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={jwt ? <Dashboard /> : <Navigate to="/login" replace />} />
      <Route path="/insights" element={jwt ? <Insights /> : <Navigate to="/login" replace />} />
      <Route path="/reports" element={jwt ? <Reports /> : <Navigate to="/login" replace />} />
      <Route path="/settings" element={jwt ? <Settings /> : <Navigate to="/login" replace />} />
      <Route path="/contracts/:id" element={jwt ? <ContractDetail /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
