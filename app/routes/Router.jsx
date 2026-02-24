import React, { useContext, useEffect, useState } from 'react'

import { AppwriteContext } from '../appwrite/AppwriteContext'
import Loading from '../components/Loading'

// Routes
import { AppStack } from './AppStack'
import { AuthStack } from './AuthStack.jsx'

export const Router = () => {
  const [isLoading, setIsLoading] = useState(true)
  const { appwrite, isLoggedIn, setIsLoggedIn } = useContext(AppwriteContext)

  useEffect(() => {
    const checkUser = async () => {
      try {
        const user = await appwrite.getCurrentUser()
        setIsLoggedIn(!!user)
      } catch (error) {
        setIsLoggedIn(false)
      } finally {
        setIsLoading(false)
      }
    }

    checkUser()
  }, [appwrite, setIsLoggedIn])

  if (isLoading) {
    return <Loading />
  }

  return isLoggedIn ? <AppStack /> : <AuthStack />
}

