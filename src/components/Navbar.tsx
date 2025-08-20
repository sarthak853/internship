import React, { useState, useRef, useEffect } from 'react'
import { FiSun, FiMoon, FiBell, FiSearch, FiLogOut } from 'react-icons/fi'
import { useTheme } from '../contexts/ThemeContext'

interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

interface NavbarProps {
  currentUser: User | null
  onLogout: () => void
}

const Navbar: React.FC<NavbarProps> = ({ currentUser, onLogout }) => {
  const { theme, toggleTheme } = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const notificationRef = useRef<HTMLDivElement>(null)
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New insight available', read: false },
    { id: 2, text: 'Weekly report ready', read: false },
  ])

  // Close notifications when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [notificationRef])

  // Handle search functionality
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Implement search functionality here
    console.log('Searching for:', searchQuery)
  }

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white dark:bg-gray-800 premium:bg-navy border-b border-gray-200 dark:border-gray-700 premium:border-charcoal glass-card">
      {/* Search */}
      <div className="flex items-center flex-1 max-w-md">
        <form onSubmit={handleSearch} className="relative w-full">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dashboards, reports, insights..."
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400 premium:bg-charcoal/30 premium:border-charcoal premium:text-platinum premium:placeholder-platinum/50 premium:focus:ring-gold premium-input"
          />
          <button type="submit" className="hidden">Search</button>
        </form>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 premium:text-platinum premium:hover:text-gold transition-colors"
        >
          {theme === 'light' ? <FiMoon className="w-5 h-5" /> : theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiSun className="w-5 h-5 text-gold" />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 premium:text-platinum premium:hover:text-gold transition-colors relative"
            aria-label="Notifications"
          >
            <FiBell className="w-5 h-5" />
            {notifications.some(n => !n.read) && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 premium:bg-teal rounded-full"></span>
            )}
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 premium:bg-navy rounded-lg shadow-lg py-2 z-50 border border-gray-200 dark:border-gray-700 premium:border-charcoal">
              {notifications.map(notification => (
                <div 
                  key={notification.id}
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 premium:hover:bg-charcoal/30 cursor-pointer"
                  onClick={() => {
                    setNotifications(notifications.map(n =>
                      n.id === notification.id ? { ...n, read: true } : n
                    ))
                  }}
                >
                  <p className="text-sm text-gray-800 dark:text-gray-200 premium:text-platinum">
                    {notification.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 premium:bg-gradient-to-r premium:from-teal premium:to-gold rounded-full flex items-center justify-center shadow-premium">
              <span className="text-sm font-medium text-white">
                {currentUser?.name?.charAt(0) || 'U'}
              </span>
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-gray-900 dark:text-white premium:text-platinum">
                {currentUser?.name || 'User'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 premium:text-platinum/70">
                {currentUser?.email || 'user@example.com'}
              </p>
            </div>
          </div>
          
          <button
            onClick={onLogout}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 premium:text-platinum premium:hover:text-gold transition-colors"
          >
            <FiLogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar