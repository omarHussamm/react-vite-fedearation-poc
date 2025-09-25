import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user] = useState({
    id: 1,
    name: 'John Doe',
    email: 'john.doe@company.com',
    role: 'Admin',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=646cff&color=fff',
    department: 'Engineering',
    joinDate: '2023-01-15'
  })

  const [isAuthenticated] = useState(true)
  
  // License state - in real app, this comes from backend
  const [licenseStatus, setLicenseStatus] = useState({
    remote1: { licensed: true, expires: '2025-12-31', plan: 'Enterprise' },
    remote2: { licensed: true, expires: '2025-06-30', plan: 'Professional' },
    remote3: { licensed: false, expires: null, plan: null }
  })

  // Mock license check - replace with real API call
  useEffect(() => {
    const checkLicenses = async () => {
      // Mock API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In real implementation:
      // const response = await fetch('/api/licenses')
      // const licenses = await response.json()
      // setLicenseStatus(licenses)
    }
    
    checkLicenses()
  }, [])

  const logout = () => {
    console.log('Logging out...')
  }

  const isRemoteLicensed = (remoteId) => {
    return licenseStatus[remoteId]?.licensed || false
  }

  const getLicenseInfo = (remoteId) => {
    return licenseStatus[remoteId] || { licensed: false, expires: null, plan: null }
  }

  // Function to update license status
  const updateLicenseStatus = (remoteId, newLicenseData) => {
    setLicenseStatus(prevStatus => ({
      ...prevStatus,
      [remoteId]: {
        licensed: newLicenseData.licensed,
        expires: newLicenseData.licensed ? newLicenseData.expires : null,
        plan: newLicenseData.licensed ? newLicenseData.plan : null
      }
    }))

    // In real implementation, also send to backend:
    // fetch(`/api/licenses/${remoteId}`, {
    //   method: 'PUT',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(newLicenseData)
    // })
  }

  const value = {
    user,
    isAuthenticated,
    logout,
    licenseStatus,
    isRemoteLicensed,
    getLicenseInfo,
    updateLicenseStatus
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}