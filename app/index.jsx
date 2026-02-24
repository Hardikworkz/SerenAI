import React, { useEffect } from 'react'
import { AppwriteProvider } from './appwrite/AppwriteContext'
import { useRouter } from 'expo-router'
import { useAuth } from './hooks/useAuth'
import Loading from './components/Loading'

function RootApp() {
  const { user, authChecked } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!authChecked) return
    if (user) {
       router.replace('/dashboard')
    } else {
      router.replace('/welcome')
    }
  }, [user, authChecked])

  if (!authChecked) {
    return <Loading />
  }
  return null
}

export default function App() {
  return (
    <AppwriteProvider>
      <RootApp />
    </AppwriteProvider>
    
  )
} 
