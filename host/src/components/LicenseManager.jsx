import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

function LicenseManager() {
  const { user, licenseStatus, updateLicenseStatus } = useAuth()
  const [editingLicense, setEditingLicense] = useState(null)
  const [formData, setFormData] = useState({})

  const remoteApps = [
    {
      id: 'remote1',
      name: 'Remote App 1',
      description: 'Basic React app with routing and authentication',
      icon: '💼'
    },
    {
      id: 'remote2', 
      name: 'Remote App 2',
      description: 'Dashboard with analytics and user management',
      icon: '📊'
    },
    {
      id: 'remote3',
      name: 'Task Manager',
      description: 'Complete task management system with CRUD operations',
      icon: '✅'
    }
  ]

  const planOptions = [
    { value: 'Basic', price: '$9/month', features: ['Basic features', 'Email support'] },
    { value: 'Professional', price: '$29/month', features: ['All Basic features', 'Priority support', 'Advanced analytics'] },
    { value: 'Enterprise', price: '$99/month', features: ['All Pro features', '24/7 support', 'Custom integrations', 'SLA'] }
  ]

  const handleEditLicense = (remoteId) => {
    const currentLicense = licenseStatus[remoteId]
    setFormData({
      licensed: currentLicense?.licensed || false,
      plan: currentLicense?.plan || 'Basic',
      expires: currentLicense?.expires || new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    })
    setEditingLicense(remoteId)
  }

  const handleSaveLicense = () => {
    updateLicenseStatus(editingLicense, formData)
    setEditingLicense(null)
    setFormData({})
  }

  const handleCancelEdit = () => {
    setEditingLicense(null)
    setFormData({})
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short', 
      day: 'numeric'
    })
  }

  const getDaysUntilExpiry = (dateString) => {
    if (!dateString) return null
    const expiry = new Date(dateString)
    const today = new Date()
    const diffTime = expiry - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getStatusBadge = (license) => {
    if (!license?.licensed) {
      return <span className="status-badge unlicensed">Unlicensed</span>
    }
    
    const daysLeft = getDaysUntilExpiry(license.expires)
    if (daysLeft < 0) {
      return <span className="status-badge expired">Expired</span>
    } else if (daysLeft < 30) {
      return <span className="status-badge expiring">Expiring Soon</span>
    } else {
      return <span className="status-badge active">Active</span>
    }
  }

  return (
    <div className="license-manager">
      <div className="license-header">
        <h1>🔑 License Management</h1>
        <p>Manage licenses for all micro-frontend applications</p>
        <div className="admin-badge">
          <span>👤 {user.name}</span>
          <span className="role-badge">Admin</span>
        </div>
      </div>

      <div className="license-grid">
        {remoteApps.map(app => {
          const license = licenseStatus[app.id]
          const isEditing = editingLicense === app.id

          return (
            <div key={app.id} className={`license-card ${!license?.licensed ? 'unlicensed' : ''}`}>
              <div className="card-header">
                <div className="app-info">
                  <span className="app-icon">{app.icon}</span>
                  <div>
                    <h3>{app.name}</h3>
                    <p>{app.description}</p>
                  </div>
                </div>
                {getStatusBadge(license)}
              </div>

              {isEditing ? (
                <div className="license-form">
                  <div className="form-group">
                    <label className="toggle-label">
                      <input
                        type="checkbox"
                        checked={formData.licensed}
                        onChange={(e) => setFormData({...formData, licensed: e.target.checked})}
                      />
                      <span className="toggle-switch"></span>
                      Licensed
                    </label>
                  </div>

                  {formData.licensed && (
                    <>
                      <div className="form-group">
                        <label>Plan</label>
                        <select
                          value={formData.plan}
                          onChange={(e) => setFormData({...formData, plan: e.target.value})}
                        >
                          {planOptions.map(plan => (
                            <option key={plan.value} value={plan.value}>
                              {plan.value} - {plan.price}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Expires</label>
                        <input
                          type="date"
                          value={formData.expires}
                          onChange={(e) => setFormData({...formData, expires: e.target.value})}
                        />
                      </div>

                      <div className="plan-features">
                        <h4>Plan Features:</h4>
                        <ul>
                          {planOptions.find(p => p.value === formData.plan)?.features.map(feature => (
                            <li key={feature}>✓ {feature}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  <div className="form-actions">
                    <button className="save-btn" onClick={handleSaveLicense}>
                      Save Changes
                    </button>
                    <button className="cancel-btn" onClick={handleCancelEdit}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="license-details">
                  {license?.licensed ? (
                    <>
                      <div className="detail-row">
                        <span className="label">Plan:</span>
                        <span className="value plan-value">{license.plan}</span>
                      </div>
                      <div className="detail-row">
                        <span className="label">Expires:</span>
                        <span className="value">{formatDate(license.expires)}</span>
                      </div>
                      <div className="detail-row">
                        <span className="label">Days Left:</span>
                        <span className={`value days-left ${getDaysUntilExpiry(license.expires) < 30 ? 'warning' : ''}`}>
                          {getDaysUntilExpiry(license.expires)} days
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="unlicensed-info">
                      <p>This application is not licensed</p>
                      <small>Users cannot access this feature</small>
                    </div>
                  )}

                  <button 
                    className="edit-btn"
                    onClick={() => handleEditLicense(app.id)}
                  >
                    Edit License
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="license-summary">
        <h3>📈 License Summary</h3>
        <div className="summary-stats">
          <div className="stat">
            <span className="stat-number">
              {Object.values(licenseStatus).filter(l => l?.licensed).length}
            </span>
            <span className="stat-label">Active Licenses</span>
          </div>
          <div className="stat">
            <span className="stat-number">
              {Object.values(licenseStatus).filter(l => !l?.licensed).length}
            </span>
            <span className="stat-label">Unlicensed</span>
          </div>
          <div className="stat">
            <span className="stat-number">
              {Object.values(licenseStatus).filter(l => {
                if (!l?.licensed || !l?.expires) return false
                return getDaysUntilExpiry(l.expires) < 30
              }).length}
            </span>
            <span className="stat-label">Expiring Soon</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LicenseManager
