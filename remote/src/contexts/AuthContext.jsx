import { createContext, useContext } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    // Fallback for standalone mode or when context is missing
    return {
      isAuthenticated: true,
      user: {
        name: 'Demo User',
        role: 'Demo',
        avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=999&color=fff',
        email: 'demo@example.com',
        department: 'Development'
      }
    }
  }
  return context
}

export const AuthProvider = ({ children, authData }) => {
  // Use authData from props, or fallback for standalone
  const value = authData || {
    isAuthenticated: true,
    user: {
      name: 'Standalone User',
      role: 'Local Dev',
      avatar: 'https://ui-avatars.com/api/?name=Local+Dev&background=666&color=fff',
      email: 'local@dev.com',
      department: 'Development'
    }
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
