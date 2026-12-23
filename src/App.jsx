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
import DashboardPage from './dashboard/DashboardPage.jsx'
import AdminDashboardPage from './dashboard/AdminDashboardPage.jsx'
import AdminVerificationQueuePage from './dashboard/AdminVerificationQueuePage.jsx'
import AdminVerifiedDealersPage from './dashboard/AdminVerifiedDealersPage.jsx'
import AdminAgentLeadsPage from './dashboard/AdminAgentLeadsPage.jsx'
import AgentsPage from './pages/AgentsPage.jsx'
import DealerRegistrationPage from './pages/DealerRegistrationPage.jsx'
import AdminQueueProvider from './dashboard/AdminQueueProvider.jsx'

function App() {
  return (
    <AdminQueueProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin-dashboard/verification-queue" element={<AdminVerificationQueuePage />} />
        <Route path="/admin-dashboard/verified-dealers" element={<AdminVerifiedDealersPage />} />
        <Route path="/admin-dashboard/agent-leads" element={<AdminAgentLeadsPage />} />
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
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/agents/register-dealer" element={<DealerRegistrationPage />} />
      </Routes>
    </AdminQueueProvider>
  )
}

export default App
