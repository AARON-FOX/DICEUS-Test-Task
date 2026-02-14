import './App.css'
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard'
import { Navbar } from './components/layout/Navbar'
import { AccountPage } from './pages/AccountPage'

function App() {
  return (
    <Router> {/* basename="/DICEUS-Test-Task" */}
      <div className="min-h-screen bg-[#0f111a] text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/account/:id" element={<AccountPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
