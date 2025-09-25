# Vite Federation Demo with Dynamic Licensing

Micro-frontend architecture with **4 React applications** featuring routing, shared authentication, and **dynamic license-based access control**.

## 🏗️ Applications

- **Host** (Port 5000) - Main shell with routing, auth, and License Manager
- **Remote** (Port 5001) - Basic React app with routing
- **Remote2** (Port 5002) - Dashboard with analytics  
- **Remote3** (Port 5003) - Task management system

## 🔑 Dynamic Licensing System

### How It Works
The License Manager in the host app controls which remotes are accessible:

- **Licensed remotes**: Show as tabs and are fully accessible
- **Unlicensed/Expired remotes**: Completely blocked from loading
- **Changes apply instantly** without page refresh

### What Happens When Disabled/Expired

When a remote license is disabled or expired:

1. **Tab disappears** from the navigation bar
2. **Direct URL access blocked** - shows license error page instead
3. **Remote app not loaded** - saves resources, no partial loading
4. **Clean error messaging** - professional upgrade prompts
5. **Automatic redirect** - if current tab becomes unlicensed, redirects to first available licensed app

### Managing Licenses

Access License Manager via "🔑 Licenses" button in header:

1. **Toggle licensing** on/off for each remote
2. **Set plans**: Basic ($9), Professional ($29), Enterprise ($99)
3. **Set expiration dates** with visual warnings for < 30 days
4. **View license summary** with statistics

### Default License State
- **Remote 1**: ✅ Licensed (Enterprise, expires 2025-12-31)
- **Remote 2**: ✅ Licensed (Professional, expires 2025-06-30)  
- **Remote 3**: ❌ Unlicensed (blocked with upgrade prompt)

## 🚀 Quick Start

### Development
```bash
pnpm install
pnpm run dev:remotes    # Start remotes (ports 5001-5003)
pnpm run dev:hosts      # Start host (port 5000)
```

### Production
```bash
pnpm run build
pnpm run serve
```

### Stop All
```bash
pnpm stop
```

## 🎯 Testing License Features

1. Navigate to **License Manager** (🔑 Licenses button)
2. **Enable Remote 3** - watch new tab appear instantly
3. **Disable Remote 1** - current tab disappears, auto-redirects
4. **Set past expiration** - see "Expired" status and blocking
5. **Direct URL test** - try accessing `/remote3` when unlicensed

## 🔧 Technical Implementation

### License Context
```javascript
const [licenseStatus, setLicenseStatus] = useState({
  remote1: { licensed: true, expires: '2025-12-31', plan: 'Enterprise' },
  remote2: { licensed: true, expires: '2025-06-30', plan: 'Professional' },
  remote3: { licensed: false, expires: null, plan: null }
})
```

### Dynamic Loading
```javascript
// Only licensed remotes are loaded
{isRemoteLicensed('remote1') && (
  <Route path="/remote1/*" element={<LicensedRemoteApp />} />
)}
```

### Production Backend
Replace mock data with real API calls:
```javascript
const response = await fetch('/api/licenses')
const licenses = await response.json()
```

## 🌐 URLs

- **Host**: http://localhost:5000
- **Remote 1**: http://localhost:5001
- **Remote 2**: http://localhost:5002  
- **Remote 3**: http://localhost:5003

---

**Perfect for enterprise applications requiring feature licensing and access control!** 🚀