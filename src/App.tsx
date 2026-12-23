import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { WatchProvider } from './state/WatchContext'
import { DashboardPage } from './pages/DashboardPage'
import { WorkstationsPage } from './pages/WorkstationsPage'
import { WorkstationDetailPage } from './pages/WorkstationDetailPage'
import { SessionsPage } from './pages/SessionsPage'
import { NewSessionPage } from './pages/NewSessionPage'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { MonitoringPage } from './pages/MonitoringPage'
import { BasicSimulationPage } from './pages/BasicSimulationPage'
import { AdvancedSimulationPage } from './pages/AdvancedSimulationPage'
import { SettingsPage } from './pages/SettingsPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return <BrowserRouter><WatchProvider><Routes><Route element={<Layout />}>
    <Route path="/" element={<DashboardPage />} />
    <Route path="/workstations" element={<WorkstationsPage />} />
    <Route path="/workstations/:id" element={<WorkstationDetailPage />} />
    <Route path="/sessions" element={<SessionsPage />} />
    <Route path="/sessions/new" element={<NewSessionPage />} />
    <Route path="/analytics" element={<AnalyticsPage />} />
    <Route path="/monitoring" element={<MonitoringPage />} />
    <Route path="/simulation/basic" element={<BasicSimulationPage />} />
    <Route path="/queue" element={<AdvancedSimulationPage />} />
    <Route path="/settings" element={<SettingsPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes></WatchProvider></BrowserRouter>
}
