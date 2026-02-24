import { useContext } from 'react'
import { AppwriteContext } from '../appwrite/AppwriteContext'

export const useAuth = () => {
  const context = useContext(AppwriteContext)

  if (!context) {
    throw new Error('useAuth must be used within AppwriteProvider')
  }

  return context
}
