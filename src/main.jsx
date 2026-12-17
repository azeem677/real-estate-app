import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useLocation } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Header from './pages/header.jsx'
import Footer from './pages/footer.jsx'
import { useSavedProperties } from './data/savedProperties.js'

function RootLayout() {
  const { pathname } = useLocation()
  const isPostPropertyPage = pathname === '/post-property'
  const savedProperties = useSavedProperties()

  return (
    <>
      {!isPostPropertyPage && <Header savedCount={savedProperties.length} />}
      <App />
      {!isPostPropertyPage && <Footer />}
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
