import { lazy, Suspense } from 'react'
import { useAuth } from '../contexts/AuthContext'

// Dynamic imports that only happen if licensed
const RemoteApp = lazy(() => 
  import('remoteApp/Button').catch(() => {
    return { default: () => <div>Remote 1 failed to load</div> }
  })
)

const RemoteApp2 = lazy(() => 
  import('remoteApp2/App').catch(() => {
    return { default: () => <div>Remote 2 failed to load</div> }
  })
)

const RemoteApp3 = lazy(() => 
  import('remoteApp3/App').catch(() => {
    return { default: () => <div>Remote 3 failed to load</div> }
  })
)

function LicenseError({ remoteId, licenseInfo }) {
  return (
    <div className="license-error">
      <div className="license-error-content">
        <h2>🔒 License Required</h2>
        <p>This feature requires a valid license.</p>
        <div className="license-details">
          <p><strong>Module:</strong> {remoteId}</p>
          <p><strong>Status:</strong> {licenseInfo.licensed ? 'Licensed' : 'Unlicensed'}</p>
          {licenseInfo.expires && (
            <p><strong>Expires:</strong> {licenseInfo.expires}</p>
          )}
        </div>
        <div className="license-actions">
          <button className="upgrade-btn">Upgrade License</button>
          <button className="contact-btn">Contact Sales</button>
        </div>
      </div>
    </div>
  )
}

function LicensedRemote({ remoteId, authData, children }) {
  const { isRemoteLicensed, getLicenseInfo } = useAuth()
  
  const isLicensed = isRemoteLicensed(remoteId)
  const licenseInfo = getLicenseInfo(remoteId)

  if (!isLicensed) {
    return <LicenseError remoteId={remoteId} licenseInfo={licenseInfo} />
  }

  return (
    <Suspense fallback={<div className="loading">Loading {remoteId}...</div>}>
      {children}
    </Suspense>
  )
}

export function LicensedRemoteApp({ authData }) {
  return (
    <LicensedRemote remoteId="remote1" authData={authData}>
      <RemoteApp authData={authData} />
    </LicensedRemote>
  )
}

export function LicensedRemoteApp2({ authData }) {
  return (
    <LicensedRemote remoteId="remote2" authData={authData}>
      <RemoteApp2 authData={authData} />
    </LicensedRemote>
  )
}

export function LicensedRemoteApp3({ authData }) {
  return (
    <LicensedRemote remoteId="remote3" authData={authData}>
      <RemoteApp3 authData={authData} />
    </LicensedRemote>
  )
}