import React, { useEffect } from 'react'
import { useRouter } from 'expo-router'
import { useAuth } from '../hooks/useAuth'
import Loading from './Loading'

const UserOnly = ({ children }) => {
  const { user, authChecked } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (authChecked && !user) {
      router.replace('/auth/login')
    }
  }, [user, authChecked])

  if (!authChecked || !user) {
    return <Loading />
  }

  return children
}

export default UserOnly
