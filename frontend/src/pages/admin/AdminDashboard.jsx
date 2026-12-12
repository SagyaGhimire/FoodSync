
import WelcomeSection from '../../components/admin/dashboard/WelcomeSection'
import DashboardStats from '../../components/admin/dashboard/DashboardStats'
import DonationActivity from '../../components/admin/dashboard/DonationActivity'
import DonationStatusChart from '../../components/admin/dashboard/DonationStatusChart'
import UserRegistrationsChart from '../../components/admin/dashboard/UserRegistrationsChart'

import RedistributionOverview from '../../components/admin/dashboard/RedistributionOverview'
import '../../components/admin/dashboard/DashboardOverview.css'

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <WelcomeSection />

      <DashboardStats />

      <div className="dashboard-chart-grid">
        <DonationActivity />
        <DonationStatusChart />
        <UserRegistrationsChart />
        <RedistributionOverview />
      </div>
    </div>
  )
}

export default AdminDashboard
