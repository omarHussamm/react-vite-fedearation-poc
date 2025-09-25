import { useState } from 'react'
import { Routes, Route, Link, BrowserRouter, useLocation } from 'react-router-dom'
import './App.css'
import { AuthProvider, useAuth } from './contexts/AuthContext'

// Remote 2 Auth Header
function Remote2Header() {
  const { user, isAuthenticated } = useAuth()
  
  if (!isAuthenticated) return null
  
  return (
    <div className="remote2-auth-header">
      <img src={user.avatar} alt="User" className="auth-avatar" />
      <div className="auth-info">
        <span className="auth-name">{user.name}</span>
        <span className="auth-role">{user.role} • Remote App 2</span>
      </div>
    </div>
  )
}

// Home component
function HomePage() {
  const [count, setCount] = useState(0)
  const { user } = useAuth() // Auth context available everywhere!
  
  return (
    <div className="remote2-app">
      <div className="remote2-header">
        <h1>🌟 Welcome {user.name}!</h1>
        <p>Remote App 2 - Department: {user.department || 'Development'}</p>
      </div>
      
      <nav className="remote2-nav">
        <Link to="/remote2" className="nav-link active">Home</Link>
        <Link to="/remote2/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/remote2/settings" className="nav-link">Settings</Link>
      </nav>
      
      <div className="remote2-content">
        <div className="counter-section">
          <h2>Interactive Counter for {user.name}</h2>
          <div className="counter-display">
            <span className="count-number">{count}</span>
          </div>
          <button className="count-btn" onClick={() => setCount(count + 1)}>
            Click me! ({count})
          </button>
        </div>
      </div>
    </div>
  )
}

// Dashboard component
function DashboardPage() {
  const { user } = useAuth() // Auth context available!
  
  return (
    <div className="remote2-app">
      <div className="remote2-header">
        <h1>📊 {user.name}'s Dashboard</h1>
        <p>Role: {user.role} - Department: {user.department || 'Development'}</p>
      </div>
      
      <nav className="remote2-nav">
        <Link to="/remote2" className="nav-link">Home</Link>
        <Link to="/remote2/dashboard" className="nav-link active">Dashboard</Link>
        <Link to="/remote2/settings" className="nav-link">Settings</Link>
      </nav>
      
      <div className="remote2-content">
        <div className="dashboard-content">
          <h2>📈 Analytics Dashboard</h2>
          <p>Welcome to your personalized dashboard, {user.name}!</p>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Users</h3>
              <p className="stat-number">1,234</p>
            </div>
            <div className="stat-card">
              <h3>Revenue</h3>
              <p className="stat-number">$12,345</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Settings component
function SettingsPage() {
  const { user } = useAuth() // Auth context available!
  
  return (
    <div className="remote2-app">
      <div className="remote2-header">
        <h1>⚙️ {user.name}'s Settings</h1>
        <p>Manage your account settings</p>
      </div>
      
      <nav className="remote2-nav">
        <Link to="/remote2" className="nav-link">Home</Link>
        <Link to="/remote2/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/remote2/settings" className="nav-link active">Settings</Link>
      </nav>
      
      <div className="remote2-content">
        <div className="settings-content">
          <h2>🔧 Configuration</h2>
          <div className="user-profile-section">
            <h3>Profile Information</h3>
            <div className="profile-info">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email || 'Not provided'}</p>
              <p><strong>Role:</strong> {user.role}</p>
              <p><strong>Department:</strong> {user.department || 'Development'}</p>
            </div>
          </div>
          <div className="settings-form">
            <div className="form-group">
              <label>Theme</label>
              <select>
                <option>Dark</option>
                <option>Light</option>
              </select>
            </div>
            <button className="save-btn">Save Settings</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// App Routes component
function AppRoutes() {
  return (
    <div>
      <Remote2Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </div>
  )
}

// Conditional Router Wrapper
function ConditionalRouter({ children }) {
  let hasRouterContext = false
  try {
    useLocation()
    hasRouterContext = true
  } catch {
    hasRouterContext = false
  }

  if (!hasRouterContext) {
    return <BrowserRouter>{children}</BrowserRouter>
  }
  
  return children
}

// Main App with conditional router
function App({ authData }) {
  return (
    <AuthProvider authData={authData}>
      <ConditionalRouter>
        <AppRoutes />
      </ConditionalRouter>
    </AuthProvider>
  )
}

export default App