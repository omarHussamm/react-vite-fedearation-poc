import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 1,
    name: 'John Doe',
    email: 'john.doe@company.com',
    role: 'Admin',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=646cff&color=fff',
    department: 'Engineering',
    joinDate: '2023-01-15'
  })

  const [isAuthenticated] = useState(true)

  const logout = () => {
    // swith user name
    setUser({
      ...user,
      name: 'Jane Doe'
    })
    console.log('Logging out...')
  }

  const contextValue = {
    user,
    isAuthenticated,
    logout
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}
