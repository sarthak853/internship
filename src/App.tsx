import React, { useState, useEffect, createContext, useContext } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import LandingPage from './pages/LandingPage'
import Settings from './pages/Settings'
import UserProfile from './pages/UserProfile'
import Insights from './pages/Insights'
import Products from './pages/Products'
import DataUpload from './pages/DataUpload'
import PasswordManager from './pages/PasswordManager'

// User type definition
interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

// Auth Context
interface AuthContextType {
  isLoggedIn: boolean
  currentUser: User | null
  login: (userData: User) => void
  logout: () => void
  setIsLoggedIn: (value: boolean) => void
  setCurrentUser: (user: User | null) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export { AuthContext }
export const useAppContext = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAppContext must be used within AuthContext.Provider')
  }
  return context
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('user'))
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('user')
    try {
      return storedUser ? JSON.parse(storedUser) : null
    } catch (e) {
      console.error('Error parsing user from localStorage on init:', e)
      localStorage.removeItem('user')
      return null
    }
  })

  useEffect(() => {
    if (isLoggedIn && currentUser) {
      localStorage.setItem('user', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('user')
    }
  }, [isLoggedIn, currentUser])

  const login = (userData: User) => {
    setCurrentUser(userData)
    setIsLoggedIn(true)
  }

  const logout = () => {
    setCurrentUser(null)
    setIsLoggedIn(false)
  }

  // Protected route component
  const ProtectedLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Navbar currentUser={currentUser} onLogout={logout} />
        {children}
      </div>
    </div>
  )

  return (
    <ThemeProvider>
      <AuthContext.Provider value={{ 
        isLoggedIn, 
        currentUser, 
        login, 
        logout, 
        setIsLoggedIn, 
        setCurrentUser 
      }}>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route 
              path="/login" 
              element={!isLoggedIn ? <Login /> : <Navigate to="/dashboard" />} 
            />
            <Route 
              path="/signup" 
              element={!isLoggedIn ? <SignUp /> : <Navigate to="/dashboard" />} 
            />
            <Route 
              path="/" 
              element={!isLoggedIn ? <LandingPage /> : <Navigate to="/dashboard" />} 
            />

            {/* Protected routes */}
            <Route 
              path="/dashboard" 
              element={isLoggedIn ? <ProtectedLayout><Dashboard /></ProtectedLayout> : <Navigate to="/login" />} 
            />
            <Route 
              path="/insights" 
              element={isLoggedIn ? <ProtectedLayout><Insights /></ProtectedLayout> : <Navigate to="/login" />} 
            />
            <Route 
              path="/products" 
              element={isLoggedIn ? <ProtectedLayout><Products /></ProtectedLayout> : <Navigate to="/login" />} 
            />
            <Route 
              path="/data-upload" 
              element={isLoggedIn ? <ProtectedLayout><DataUpload /></ProtectedLayout> : <Navigate to="/login" />} 
            />
            <Route 
              path="/password-manager" 
              element={isLoggedIn ? <ProtectedLayout><PasswordManager /></ProtectedLayout> : <Navigate to="/login" />} 
            />
            <Route 
              path="/users" 
              element={isLoggedIn ? <ProtectedLayout><UserProfile /></ProtectedLayout> : <Navigate to="/login" />} 
            />
            <Route 
              path="/settings" 
              element={isLoggedIn ? <ProtectedLayout><Settings /></ProtectedLayout> : <Navigate to="/login" />} 
            />
            
            {/* Fallback route */}
            <Route path="*" element={<Navigate to={isLoggedIn ? "/dashboard" : "/"} replace />} />
          </Routes>
        </Router>
      </AuthContext.Provider>
    </ThemeProvider>
  )
}

export default App