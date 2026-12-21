import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/homePage.jsx'
import ListingPage from './pages/ListingPage.jsx'
import RentPage from './pages/RentPage.jsx'
import PlotsPage from './pages/PlotsPage.jsx'
import HomeFinancePage from './pages/HomeFinancePage.jsx'
import AreaRatesPage from './pages/AreaRatesPage.jsx'
import PropertyDetailPage from './pages/PropertyDetailPage.jsx'
import PostPropertyPage from './pages/PostPropertyPage.jsx'
import SavedPropertiesPage from './pages/SavedPropertiesPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/buy" element={<ListingPage />} />
      <Route path="/rent" element={<RentPage />} />
      <Route path="/plots" element={<PlotsPage />} />
      <Route path="/finance" element={<HomeFinancePage />} />
      <Route path="/area-rates" element={<AreaRatesPage />} />
      <Route path="/listings" element={<ListingPage />} />
      <Route path="/property/:propertyId" element={<PropertyDetailPage />} />
      <Route path="/post-property" element={<PostPropertyPage />} />
      <Route path="/saved" element={<SavedPropertiesPage />} />
    </Routes>
  )
}

export default App
