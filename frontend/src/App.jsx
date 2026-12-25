
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/auth/LoginPage'
import AdminLayout from './layouts/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import UserManagement from "./pages/admin/UserManagement";  
import RestaurantManagement from "./pages/admin/RestaurantManagement";
import RecipientOrganisationManagement from "./pages/admin/RecipientOrganisationManagement";
import DonationManagement from "./pages/admin/DonationManagement";
import ReportsAnalytics from "./pages/admin/ReportsAnalytics";
import ActivityLogs from "./pages/admin/ActivityLogs";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="restaurants" element={<RestaurantManagement />} />
          <Route path="organisations" element={<RecipientOrganisationManagement />} />
          <Route path="donations" element={<DonationManagement />} />
          <Route path="reports" element={<ReportsAnalytics />} />
          <Route path="activity-logs" element={<ActivityLogs />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
