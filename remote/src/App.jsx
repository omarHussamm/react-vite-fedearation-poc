import { useState } from 'react'
import { Routes, Route, Link, BrowserRouter, useLocation } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import './App.css'
import { Button } from "./components/Button"
import NewPage from './pages/NewPage'
import { AuthProvider, useAuth } from './contexts/AuthContext'

// Header component that uses auth context
function RemoteHeader() {
  const { user, isAuthenticated } = useAuth()
  
  if (!isAuthenticated) return null
  
  return (
    <div className="remote-auth-header">
      <img src={user.avatar} alt="User" className="auth-avatar" />
      <div className="auth-info">
        <span className="auth-name">{user.name}</span>
        <span className="auth-role">{user.role} • Remote App 1</span>
      </div>
    </div>
  )
}

function HomePage() {
  const [count, setCount] = useState(0)
  const { user } = useAuth() // Can use auth anywhere!

  return (
    <div className="App">
      <div>
        <a href="https://vitejs.dev" target="_blank">
          <img src="/vite.svg" className="logo" alt="Vite logo" />
        </a>
        <a href="https://reactjs.org" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Hello {user.name}! 👋</h1>
      <p>Welcome to Remote App 1 ({user.role})</p>
      
      {/* Internal navigation for Remote 1 */}
      <div className="remote-nav">
        <Link to="/remote1" className="remote-nav-link">Home</Link>
        <Link to="/remote1/new-page" className="remote-nav-link">New Page</Link>
      </div>
      
      <div className="card">
        <Button />
        <p>Edit <code>src/App.jsx</code> and save to test HMR</p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </div>
  )
}

// App Routes component
function AppRoutes() {
  return (
    <div>
      <RemoteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/new-page" element={<NewPage />} />
      </Routes>
    </div>
  )
}

// Conditional Router Wrapper
function ConditionalRouter({ children }) {
  // Check if we're already inside a router context
  let hasRouterContext = false
  try {
    useLocation()
    hasRouterContext = true
  } catch {
    hasRouterContext = false
  }

  // If no router context, wrap with BrowserRouter (standalone mode)
  if (!hasRouterContext) {
    return <BrowserRouter>{children}</BrowserRouter>
  }
  
  // If router context exists, just return children (federated mode)
  return children
}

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