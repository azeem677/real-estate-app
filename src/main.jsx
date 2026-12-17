import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useLocation } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Header from './pages/header.jsx'
import Footer from './pages/footer.jsx'

function RootLayout({ savedCount }) {
  const { pathname } = useLocation()
  const isPostPropertyPage = pathname === '/post-property'

  return (
    <>
      {!isPostPropertyPage && <Header savedCount={savedCount} />}
      <App />
      {!isPostPropertyPage && <Footer />}
    </>
  )
}

function Root() {
  const [savedCount] = useState(3)

  return (
    <StrictMode>
      <BrowserRouter>
        <RootLayout savedCount={savedCount} />
      </BrowserRouter>
    </StrictMode>
  )
}

export default Root

createRoot(document.getElementById('root')).render(<Root />)
