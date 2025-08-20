import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { 
  FiHome, 
  FiBarChart as FiBarChart3, 
  FiPackage, 
  FiUsers, 
  FiSettings,
  FiTrendingUp,
  FiMessageSquare,
  FiUploadCloud,
  FiLock
} from 'react-icons/fi'
import clsx from 'clsx'
import AICopilot from './AICopilot'

interface NavItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: FiHome },
  { name: 'Insights', href: '/insights', icon: FiBarChart3 },
  { name: 'Products', href: '/products', icon: FiPackage },
  { name: 'Data Upload', href: '/data-upload', icon: FiUploadCloud },
  { name: 'Password Manager', href: '/password-manager', icon: FiLock },
  { name: 'Users', href: '/users', icon: FiUsers },
  { name: 'Settings', href: '/settings', icon: FiSettings },
]

const Sidebar: React.FC = () => {
  const [isCopilotOpen, setIsCopilotOpen] = useState(false)

  return (
    <>
      <div className="flex flex-col w-64 bg-white dark:bg-gray-800 premium:bg-navy border-r border-gray-200 dark:border-gray-700 premium:border-charcoal glass-card">
        {/* Logo */}
        <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200 dark:border-gray-700 premium:border-charcoal">
          <div className="flex items-center space-x-2">
            <FiTrendingUp className="w-8 h-8 text-primary-600 premium:text-gold animate-pulse-slow" />
            <span className="text-xl font-bold text-gray-900 dark:text-white premium:text-platinum">
              DataVue
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                clsx(
                  'flex items-center px-3 py-2 text-sm font-medium rounded-2xl transition-colors',
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400 premium:bg-charcoal/30 premium:text-teal premium:border-l-2 premium:border-teal'
                    : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700 premium:text-platinum premium:hover:bg-charcoal/20'
                )
              }
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* AI Copilot Button */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 premium:border-charcoal">
          <button 
            onClick={() => setIsCopilotOpen(true)}
            className="flex items-center w-full px-3 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors premium:bg-gradient-to-r premium:from-charcoal premium:to-navy premium:border premium:border-gold premium:hover:shadow-premium premium:rounded-2xl btn-premium"
          >
            <FiMessageSquare className="w-5 h-5 mr-3" />
            AI Copilot
          </button>
        </div>
      </div>

      {/* AI Copilot Modal */}
      <AICopilot 
        isOpen={isCopilotOpen} 
        onClose={() => setIsCopilotOpen(false)} 
      />
    </>
  )
}

export default Sidebar