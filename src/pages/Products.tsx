import React, { useState } from 'react'
import { FiSearch, FiFilter, FiTrendingUp, FiTrendingDown, FiPackage } from 'react-icons/fi'
import KPICard from '../components/KPICard'

interface Product {
  id: string
  name: string
  category: string
  revenue: number
  units: number
  avgPrice: number
  repurchaseRate: number
  trend: 'up' | 'down' | 'stable'
}

const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Widget A',
    category: 'Electronics',
    revenue: 15420,
    units: 342,
    avgPrice: 45.09,
    repurchaseRate: 23.5,
    trend: 'up'
  },
  {
    id: '2',
    name: 'Essential Kit B',
    category: 'Home & Garden',
    revenue: 12890,
    units: 198,
    avgPrice: 65.10,
    repurchaseRate: 18.2,
    trend: 'down'
  },
  {
    id: '3',
    name: 'Pro Series C',
    category: 'Electronics',
    revenue: 18750,
    units: 125,
    avgPrice: 150.00,
    repurchaseRate: 31.8,
    trend: 'up'
  },
  {
    id: '4',
    name: 'Basic Starter D',
    category: 'Accessories',
    revenue: 8940,
    units: 447,
    avgPrice: 20.00,
    repurchaseRate: 15.7,
    trend: 'stable'
  }
]

const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState<keyof Product>('revenue')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  const categories = ['all', ...Array.from(new Set(sampleProducts.map(p => p.category)))]

  const filteredProducts = sampleProducts
    .filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === 'all' || product.category === selectedCategory)
    )
    .sort((a, b) => {
      const aVal = a[sortBy]
      const bVal = b[sortBy]
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }
      return sortOrder === 'asc' ? Number(aVal) - Number(bVal) : Number(bVal) - Number(aVal)
    })

  const totalRevenue = sampleProducts.reduce((sum, p) => sum + p.revenue, 0)
  const totalUnits = sampleProducts.reduce((sum, p) => sum + p.units, 0)
  const avgRepurchaseRate = sampleProducts.reduce((sum, p) => sum + p.repurchaseRate, 0) / sampleProducts.length

  const handleSort = (field: keyof Product) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setSortOrder('desc')
    }
  }

  const getTrendIcon = (trend: Product['trend']) => {
    switch (trend) {
      case 'up':
        return <FiTrendingUp className="w-4 h-4 text-green-500" />
      case 'down':
        return <FiTrendingDown className="w-4 h-4 text-red-500" />
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full" />
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Product Insights
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Analyze product performance, repurchase rates, and customer journey insights
        </p>
      </div>

      {/* Product Overview KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard
          title="Total Product Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          delta="+8.2%"
          icon={FiPackage}
          sparklineData={[45000, 47000, 49000, 51000, totalRevenue]}
        />
        <KPICard
          title="Units Sold"
          value={totalUnits.toLocaleString()}
          delta="+12.5%"
          icon={FiTrendingUp}
          sparklineData={[950, 980, 1020, 1080, totalUnits]}
        />
        <KPICard
          title="Avg Repurchase Rate"
          value={`${avgRepurchaseRate.toFixed(1)}%`}
          delta="+2.1%"
          icon={FiTrendingUp}
          sparklineData={[20.1, 21.2, 22.0, 21.8, avgRepurchaseRate]}
        />
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center space-x-2">
            <FiFilter className="w-4 h-4 text-gray-500" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Product Performance ({filteredProducts.length} products)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Product
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('revenue')}
                >
                  Revenue {sortBy === 'revenue' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('units')}
                >
                  Units {sortBy === 'units' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('avgPrice')}
                >
                  Avg Price {sortBy === 'avgPrice' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('repurchaseRate')}
                >
                  Repurchase Rate {sortBy === 'repurchaseRate' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Trend
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {product.name}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {product.category}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    ${product.revenue.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {product.units.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    ${product.avgPrice.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {product.repurchaseRate.toFixed(1)}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getTrendIcon(product.trend)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Products