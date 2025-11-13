import React, { createContext, useContext, useState, useEffect } from 'react'
import primusAuth from '../services/primusAuth'
import primusRBAC from '../services/primusRBAC'

const PrimusContext = createContext()

export const usePrimus = () => {
  const context = useContext(PrimusContext)
  if (!context) {
    throw new Error('usePrimus must be used within PrimusProvider')
  }
  return context
}

export const PrimusProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [permissions, setPermissions] = useState([])

  useEffect(() => {
    const initialize = async () => {
      try {
        if (primusAuth.isAuthenticated()) {
          const currentUser = await primusAuth.getCurrentUser()
          setUser(currentUser)
          // Note: Backend automatically logs auth events, no need to call logUserLogin
          // Extract permissions from user role instead of fetching separately
          setPermissionsFromRole(currentUser.role)
        }
      } catch (error) {
        console.error('Initialization error:', error)
        await primusAuth.logout()
      } finally {
        setLoading(false)
      }
    }

    initialize()
  }, [])

  const setPermissionsFromRole = (role) => {
    // Define permissions based on role
    const rolePermissions = {
      platform_admin: [
        { action: 'read', resource: 'users' },
        { action: 'write', resource: 'users' },
        { action: 'read', resource: 'roles' },
        { action: 'write', resource: 'roles' },
        { action: 'read', resource: 'logs' },
      ],
      tenant_admin: [
        { action: 'read', resource: 'users' },
        { action: 'write', resource: 'users' },
        { action: 'read', resource: 'roles' },
        { action: 'read', resource: 'logs' },
      ],
      user: [
        { action: 'read', resource: 'users' },
      ]
    }
    setPermissions(rolePermissions[role] || [])
  }

  const fetchPermissions = async (userId) => {
    try {
      const roles = await primusRBAC.getUserRoles(userId)
      const allPermissions = roles.flatMap(role => role.permissions || [])
      setPermissions(allPermissions)
    } catch (error) {
      console.error('Failed to fetch permissions:', error)
    }
  }

  const login = async (email, password) => {
    setLoading(true)
    try {
      const loggedInUser = await primusAuth.login(email, password)
      setUser(loggedInUser)
      // Note: Backend automatically logs user.login events
      setPermissionsFromRole(loggedInUser.role)
      return loggedInUser
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    // Note: Backend automatically logs user.logout events
    await primusAuth.logout()
    setUser(null)
    setPermissions([])
  }

  const hasPermission = (action, resource) => {
    return primusRBAC.hasPermission(permissions, action, resource)
  }

  const loginWithAzure = () => {
    primusAuth.initiateAzureLogin()
  }

  return (
    <PrimusContext.Provider value={{
      user,
      loading,
      login,
      logout,
      loginWithAzure,
      hasPermission,
      permissions,
      isAuthenticated: !!user
    }}>
      {children}
    </PrimusContext.Provider>
  )
}
