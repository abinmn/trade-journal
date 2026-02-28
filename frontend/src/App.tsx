import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import AuthPage from './pages/AuthPage'
import { DashboardLayout } from './layouts/DashboardLayout'

// Pages
import Dashboard from './pages/Dashboard'
import TradeLog from './pages/TradeLog'

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to="/auth" />
  return <DashboardLayout>{children}</DashboardLayout>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<AuthPage />} />
        
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/trades" element={<ProtectedRoute><TradeLog /></ProtectedRoute>} />
        
        {/* Placeholders for upcoming pages */}
        <Route path="/calendar" element={<ProtectedRoute><div>Calendar View (WIP)</div></ProtectedRoute>} />
        <Route path="/performance" element={<ProtectedRoute><div>Performance Metrics (WIP)</div></ProtectedRoute>} />
        <Route path="/ai" element={<ProtectedRoute><div>AI Analyzer (WIP)</div></ProtectedRoute>} />
        <Route path="/accounts" element={<ProtectedRoute><div>Accounts Manager (WIP)</div></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><div>Settings Page (WIP)</div></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
