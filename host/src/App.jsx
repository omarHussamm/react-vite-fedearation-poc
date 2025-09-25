import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import './App.css'
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx';
import MyProfile from './components/MyProfile';
import LicenseManager from './components/LicenseManager';
import './components/LicenseManager.css';
import { LicensedRemoteApp, LicensedRemoteApp2, LicensedRemoteApp3 } from './components/LicensedRemoteLoader';

function AppContent() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, logout, isRemoteLicensed } = useAuth()

  // Check for special pages
  const isProfilePage = location.pathname === '/my-profile'
  const isLicensePage = location.pathname === '/license-manager'

  // If profile page, render full-page profile
  if (isProfilePage) {
    return (
      <div className="App profile-layout">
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
        
        <div className="profile-content-full">
          <MyProfile />
        </div>
      </div>
    )
  }

  // If license page, render full-page license manager
  if (isLicensePage) {
    return (
      <div className="App profile-layout">
        <div className="profile-header">
          <div className="profile-header-content">
            <button 
              className="back-to-app-btn"
              onClick={() => navigate('/remote1')}
            >
              ← Back to App
            </button>
            <h1>License Management</h1>
            <div className="admin-indicator">
              <span>🔑</span>
            </div>
          </div>
        </div>
        
        <div className="profile-content-full">
          <LicenseManager />
        </div>
      </div>
    )
  }

  // Normal tabbed interface for non-special pages
  const getActiveTab = () => {
    if (location.pathname.startsWith('/remote1')) return 'remote1'
    if (location.pathname.startsWith('/remote2')) return 'remote2'
    if (location.pathname.startsWith('/remote3')) return 'remote3'
    return 'remote1'
  }

  const activeTab = getActiveTab()

  // Only create tabs for licensed remotes
  const tabs = [
    isRemoteLicensed('remote1') && {
      id: 'remote1',
      name: 'Remote App',
      path: '/remote1',
      component: <LicensedRemoteApp authData={{ user, isAuthenticated }} />
    },
    isRemoteLicensed('remote2') && {
      id: 'remote2', 
      name: 'Remote App 2',
      path: '/remote2',
      component: <LicensedRemoteApp2 authData={{ user, isAuthenticated }} />
    },
    isRemoteLicensed('remote3') && {
      id: 'remote3',
      name: 'Task Manager',
      path: '/remote3',
      component: <LicensedRemoteApp3 authData={{ user, isAuthenticated }} />
    }
  ].filter(Boolean) // Remove unlicensed tabs

  const handleTabClick = (tab) => {
    navigate(tab.path)
  }

  const getFirstLicensedRoute = () => {
    if (isRemoteLicensed('remote1')) return '/remote1'
    if (isRemoteLicensed('remote2')) return '/remote2'  
    if (isRemoteLicensed('remote3')) return '/remote3'
    return '/no-license'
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
                  <button 
                    className="license-btn"
                    onClick={() => navigate('/license-manager')}
                  >
                    🔑 Licenses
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
          {tabs.length === 0 ? (
            <div className="no-licenses-message">
              <p>🔒 No licensed applications available</p>
              <button 
                className="manage-licenses-btn"
                onClick={() => navigate('/license-manager')}
              >
                Manage Licenses
              </button>
            </div>
          ) : (
            tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => handleTabClick(tab)}
              >
                {tab.name}
              </button>
            ))
          )}
        </div>

        {/* Tab Content - only for non-special routes */}
        <div className="tab-content">
          <Routes>
            {isRemoteLicensed('remote1') && (
              <Route path="/remote1/*" element={<LicensedRemoteApp authData={{ user, isAuthenticated }} />} />
            )}
            {isRemoteLicensed('remote2') && (
              <Route path="/remote2/*" element={<LicensedRemoteApp2 authData={{ user, isAuthenticated }} />} />
            )}
            {isRemoteLicensed('remote3') && (
              <Route path="/remote3/*" element={<LicensedRemoteApp3 authData={{ user, isAuthenticated }} />} />
            )}
            <Route path="/" element={<Navigate to={getFirstLicensedRoute()} replace />} />
            <Route path="/no-license" element={
              <div className="no-license-page">
                <h2>🔒 No Licensed Applications</h2>
                <p>Please contact your administrator to enable application licenses.</p>
                <button 
                  className="manage-licenses-btn"
                  onClick={() => navigate('/license-manager')}
                >
                  Manage Licenses
                </button>
              </div>
            } />
          </Routes>
        </div>
      </div>

      <div className="footer-info">
        <p>🎯 Each tab represents a different micro-frontend</p>
        <p>💡 License-controlled access with dynamic loading!</p>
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
          <Route path="/license-manager" element={<AppContent />} />
          <Route path="/*" element={<AppContent />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App