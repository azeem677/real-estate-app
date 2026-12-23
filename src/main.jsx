import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, useLocation } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Header from './pages/header.jsx'
import Footer from './pages/footer.jsx'
import { useSavedProperties } from './data/savedProperties.js'
import { isAuthenticated } from './data/auth.js'

function RootLayout() {
  const location = useLocation()
  const { pathname } = location
  const isPostPropertyPage = pathname === '/post-property'
  const isLoginPage = pathname === '/login'
  const isAdminDashboardPage = pathname.startsWith('/admin-dashboard')
  const isPublicAgentPage = pathname === '/agents' || pathname === '/agents/register-dealer'
  const requiresLogin = pathname !== '/' && !isPublicAgentPage && !isLoginPage
  const savedProperties = useSavedProperties()

  if (requiresLogin && !isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <>
      {!isPostPropertyPage && !isLoginPage && !isAdminDashboardPage && <Header savedCount={savedProperties.length} />}
      <App />
      {!isPostPropertyPage && !isLoginPage && !isAdminDashboardPage && <Footer />}
    </>
  )
}

function Root() {
  return (
    <StrictMode>
      <BrowserRouter>
        <RootLayout />
      </BrowserRouter>
    </StrictMode>
  )
}

export default Root

createRoot(document.getElementById('root')).render(<Root />)
