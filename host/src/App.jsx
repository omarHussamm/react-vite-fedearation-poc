import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import './App.css'
import RemoteApp from 'remoteApp/Button';
import RemoteApp2 from 'remoteApp2/App';
import RemoteApp3 from 'remoteApp3/App';
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx';
import MyProfile from './components/MyProfile';

function AppContent() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  // Check if we're on profile page
  const isProfilePage = location.pathname === '/my-profile'

  // If profile page, render full-page profile
  if (isProfilePage) {
    return (
      <div className="App profile-layout">
        {/* Profile Header - different from main header */}
        <div className="profile-header">
          <div className="profile-header-content">
            <button 
              className="back-to-app-btn"
              onClick={() => navigate('/remote1')}
            >
              ← Back to App
            </button>
            <h1>My Profile</h1>
            <div className="user-avatar-large">
              <img src={user.avatar} alt="Profile" className="avatar-large" />
            </div>
          </div>
        </div>
        
        {/* Full Profile Content */}
        <div className="profile-content-full">
          <MyProfile />
        </div>
      </div>
    )
  }

  // Normal tabbed interface for non-profile pages
  const getActiveTab = () => {
    if (location.pathname.startsWith('/remote1')) return 'remote1'
    if (location.pathname.startsWith('/remote2')) return 'remote2'
    if (location.pathname.startsWith('/remote3')) return 'remote3'
    return 'remote1'
  }

  const activeTab = getActiveTab()

  const tabs = [
    {
      id: 'remote1',
      name: 'Remote App',
      path: '/remote1',
      component: <RemoteApp authData={{ user, isAuthenticated }} />
    },
    {
      id: 'remote2',
      name: 'Remote App 2',
      path: '/remote2',
      component: <RemoteApp2 authData={{ user, isAuthenticated }} />
    },
    {
      id: 'remote3',
      name: 'Task Manager',
      path: '/remote3',
      component: <RemoteApp3 authData={{ user, isAuthenticated }} />
    }
  ]

  const handleTabClick = (tab) => {
    navigate(tab.path)
  }

  return (
    <div className="App">
      {/* Header with User Profile */}
      <div className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1>Micro-Frontend Hub</h1>
            <p className="subtitle">Module Federation with Multiple Remotes</p>
          </div>
          <div className="header-right">
            {isAuthenticated && (
              <div className="user-profile-header">
                <img src={user.avatar} alt="Profile" className="profile-avatar-small" />
                <div className="user-info">
                  <span className="user-name">{user.name}</span>
                  <span className="user-role">{user.role}</span>
                </div>
                <div className="profile-actions">
                  <button
                    className="profile-btn"
                    onClick={() => navigate('/my-profile')}
                  >
                    My Profile
                  </button>
                  <button className="logout-btn" onClick={logout}>
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="tabs-container">
        <div className="tabs-nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabClick(tab)}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab Content - only for non-profile routes */}
        <div className="tab-content">
          <Routes>
            <Route path="/remote1/*" element={<RemoteApp authData={{ user, isAuthenticated }} />} />
            <Route path="/remote2/*" element={<RemoteApp2 authData={{ user, isAuthenticated }} />} />
            <Route path="/remote3/*" element={<RemoteApp3 authData={{ user, isAuthenticated }} />} />
            <Route path="/" element={<Navigate to="/remote1" replace />} />
          </Routes>
        </div>
      </div>

      <div className="footer-info">
        <p>🎯 Each tab represents a different micro-frontend</p>
        <p>💡 URLs: /remote1, /remote2 - Ready for host pages later!</p>
      </div>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/my-profile" element={<AppContent />} />
          <Route path="/*" element={<AppContent />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App