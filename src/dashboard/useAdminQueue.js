import { useContext } from 'react'
import AdminQueueContext from './adminQueueContext.js'

export default function useAdminQueue() {
  const context = useContext(AdminQueueContext)

  if (!context) {
    throw new Error('useAdminQueue must be used within AdminQueueProvider')
  }

  return context
}
