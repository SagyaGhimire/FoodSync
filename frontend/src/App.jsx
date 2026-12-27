
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import LoginPage from './pages/auth/LoginPage'

import AdminLayout from './layouts/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import UserManagement from './pages/admin/UserManagement'
import RestaurantManagement from './pages/admin/RestaurantManagement'
import RecipientOrganisationManagement from './pages/admin/RecipientOrganisationManagement'
import DonationManagement from './pages/admin/DonationManagement'
import ReportsAnalytics from './pages/admin/ReportsAnalytics'
import ActivityLogs from './pages/admin/ActivityLogs'
import Notifications from './pages/admin/Notifications'
import Settings from './pages/admin/Settings'
import AdminProfile from './pages/admin/AdminProfile'

import OrganizationLayout from './layouts/OrganizationLayout'
import OrganizationDashboard from './pages/organization/OrganizationDashboard'
import DonationRequests from './pages/organization/DonationRequests'
import DonationRequestDetails from './pages/organization/DonationRequestDetails'
import ReceivedDonations from './pages/organization/ReceivedDonations'
import FoodRequirements from './pages/organization/FoodRequirements'
import CapacityManagement from './pages/organization/CapacityManagement'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="restaurants" element={<RestaurantManagement />} />
          <Route path="organisations" element={<RecipientOrganisationManagement />} />
          <Route path="donations" element={<DonationManagement />} />
          <Route path="reports" element={<ReportsAnalytics />} />
          <Route path="activity-logs" element={<ActivityLogs />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>

        <Route path="/organization" element={<OrganizationLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<OrganizationDashboard />} />
          <Route path="donation-requests" element={<DonationRequests />} />
          <Route path="donation-requests/:id" element={<DonationRequestDetails />} />
          <Route path="donations" element={<ReceivedDonations />} />
          <Route path="requirements" element={<FoodRequirements />} />
          <Route path="capacity" element={<CapacityManagement />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
