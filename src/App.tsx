import { Toaster } from 'sonner'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from '@/app/guards'
import { LandingPage } from '@/app/landing-page'
import { DashboardLayout, MarketingLayout } from '@/app/layouts'
import { LoginPage } from '@/app/auth/login/page'
import { RegisterPage } from '@/app/auth/register/page'
import { DashboardPage } from '@/app/dashboard/dashboard-page'
import { JobsPage } from '@/app/dashboard/jobs/page'
import { JobDetailPage } from '@/app/dashboard/jobs/detail-page'
import { ProposalsPage } from '@/app/dashboard/proposals/page'
import { ProposalDetailPage } from '@/app/dashboard/proposals/detail-page'
import { ApplicationsPage } from '@/app/dashboard/applications/page'
import { AnalyticsPage } from '@/app/dashboard/analytics/page'
import { CompetitorsPage } from '@/app/dashboard/competitors/page'
import { ProfilePage } from '@/app/dashboard/profile/page'
import { SettingsPage } from '@/app/dashboard/settings/page'
import { ROUTES } from '@/lib/utils/constants'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={ROUTES.home}
          element={
            <MarketingLayout>
              <LandingPage />
            </MarketingLayout>
          }
        />
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route path={ROUTES.register} element={<RegisterPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="jobs" element={<JobsPage />} />
          <Route path="jobs/:id" element={<JobDetailPage />} />
          <Route path="proposals" element={<ProposalsPage />} />
          <Route path="proposals/:id" element={<ProposalDetailPage />} />
          <Route path="applications" element={<ApplicationsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="competitors" element={<CompetitorsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
      </Routes>
      <Toaster richColors position="top-right" />
    </BrowserRouter>
  )
}

export default App
