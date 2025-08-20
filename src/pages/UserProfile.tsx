import React from 'react'
import { FiUsers, FiTrendingUp, FiDollarSign, FiShoppingCart } from 'react-icons/fi'
import KPICard from '../components/KPICard'

const UserProfile: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          User Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage user accounts, permissions, and access controls
        </p>
      </div>

      {/* User Overview KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KPICard
          title="Total Users"
          value="2,847"
          delta="+12.3%"
          icon={FiUsers}
          sparklineData={[2650, 2720, 2780, 2820, 2847]}
        />
        <KPICard
          title="Active Users"
          value="2,234"
          delta="+8.7%"
          icon={FiTrendingUp}
          sparklineData={[2100, 2150, 2180, 2210, 2234]}
        />
        <KPICard
          title="Avg Revenue per User"
          value="$127.50"
          delta="+5.2%"
          icon={FiDollarSign}
          sparklineData={[120, 122, 125, 126, 127.5]}
        />
        <KPICard
          title="User Retention"
          value="78.9%"
          delta="+2.1%"
          icon={FiShoppingCart}
          sparklineData={[76.2, 77.1, 77.8, 78.5, 78.9]}
        />
      </div>

      {/* User Management Content */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          User Management Features
        </h2>
        <div className="text-center py-12">
          <FiUsers className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            User management features will be implemented here
          </p>
          <p className="text-sm text-gray-400">
            This includes user roles, permissions, activity logs, and account management
          </p>
        </div>
      </div>
    </div>
  )
}

export default UserProfile