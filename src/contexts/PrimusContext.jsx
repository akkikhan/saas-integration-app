import React, { createContext, useContext, useState, useEffect } from 'react'
import primusAuth from '../services/primusAuth'
import primusRBAC from '../services/primusRBAC'
import primusLogging from '../services/primusLogging'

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
          await primusLogging.logUserLogin(currentUser.id, currentUser.email)
          await fetchPermissions(currentUser.id)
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
      await primusLogging.logUserLogin(loggedInUser.id, loggedInUser.email)
      await fetchPermissions(loggedInUser.id)
      return loggedInUser
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    if (user) {
      await primusLogging.logUserLogout(user.id)
    }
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
