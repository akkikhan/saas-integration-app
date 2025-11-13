import React from 'react'
import { Navigate } from 'react-router-dom'
import { usePrimus } from '../contexts/PrimusContext'

export const ProtectedRoute = ({ children, requiredPermission }) => {
  const { user, loading, hasPermission } = usePrimus()

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div>Loading...</div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (requiredPermission) {
    const [action, resource] = requiredPermission.split(':')
    if (!hasPermission(action, resource)) {
      return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <div style={{ color: 'red' }}>
            Access Denied: You don't have permission to view this page.
          </div>
        </div>
      )
    }
  }

  return children
}
