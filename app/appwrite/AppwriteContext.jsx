import React, { createContext, useState, useEffect } from 'react'
import { appwriteService } from './services'

export const AppwriteContext = createContext()

export const AppwriteProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [authChecked, setAuthChecked] = useState(false)

  // helper to refresh current user and login state
  const refreshUser = async () => {
    try {
      const u = await appwriteService.getCurrentUser()
      if (u) {
        setUser(u)
        setIsLoggedIn(true)
      } else {
        setUser(null)
        setIsLoggedIn(false)
      }
    } catch (err) {
      setUser(null)
      setIsLoggedIn(false)
    } finally {
      setAuthChecked(true)
    }
  }

  // execute once on mount to populate state
  useEffect(() => {
    refreshUser()
  }, [])

  const login = async (email, password) => {
    const session = await appwriteService.login({ email, password })
    if (session) {
      await refreshUser()
    }
    return session
  }

  const register = async (name, email, password) => {
    const newUser = await appwriteService.createAccount({ name, email, password })
    if (newUser) {
      // createAccount already calls login internally
      await refreshUser()
    }
    return newUser
  }

  const logout = async () => {
    await appwriteService.logout()
    setIsLoggedIn(false)
    setUser(null)
  }

  return (
    <AppwriteContext.Provider
      value={{
        appwrite: appwriteService,
        isLoggedIn,
        user,
        authChecked,
        login,
        register,
        logout,
        setIsLoggedIn, // rarely needed outside context
      }}
    >
      {children}
    </AppwriteContext.Provider>
  )
}
