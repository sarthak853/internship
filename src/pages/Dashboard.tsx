import React, { useState, useCallback } from 'react'
import { FiDollarSign, FiShoppingCart, FiUsers, FiTrendingUp } from 'react-icons/fi'
import KPICard from '../components/KPICard'
import TimeSeriesChart from '../components/TimeSeriesChart'
import WidgetContainer, { Widget } from '../components/WidgetContainer'

// Sample data
const kpiMetrics = [
  { 
    title: "Total Revenue", 
    value: "$52,300", 
    delta: "+5.3%", 
    icon: FiDollarSign,
    sparklineData: [45000, 47000, 49000, 51000, 52300]
  },
  { 
    title: "Orders", 
    value: "1,230", 
    delta: "+2.1%", 
    icon: FiShoppingCart,
    sparklineData: [1100, 1150, 1180, 1200, 1230]
  },
  { 
    title: "Customers", 
    value: "980", 
    delta: "-1.2%", 
    icon: FiUsers,
    sparklineData: [1020, 1000, 995, 985, 980]
  },
  { 
    title: "Conversion Rate", 
    value: "3.8%", 
    delta: "+0.3%", 
    icon: FiTrendingUp,
    sparklineData: [3.2, 3.4, 3.5, 3.7, 3.8]
  }
]

const timeSeriesData = [
  {
    label: 'Revenue',
    data: [
      { x: '2024-01', y: 45000 },
      { x: '2024-02', y: 47000 },
      { x: '2024-03', y: 49000 },
      { x: '2024-04', y: 51000 },
      { x: '2024-05', y: 52300 },
    ],
    color: '#3b82f6'
  },
  {
    label: 'Orders',
    data: [
      { x: '2024-01', y: 1100 },
      { x: '2024-02', y: 1150 },
      { x: '2024-03', y: 1180 },
      { x: '2024-04', y: 1200 },
      { x: '2024-05', y: 1230 },
    ],
    color: '#10b981'
  }
]

const Dashboard: React.FC = () => {
  const [widgets, setWidgets] = useState<Widget[]>([
    {
      id: '1',
      type: 'kpi',
      title: 'Revenue Overview',
      config: {},
      position: { x: 0, y: 0 },
      size: { width: 1, height: 1 }
    },
    {
      id: '2',
      type: 'chart',
      title: 'Sales Trend',
      config: {},
      position: { x: 1, y: 0 },
      size: { width: 2, height: 1 }
    }
  ])

  const handleWidgetsChange = useCallback((newWidgets: Widget[]) => {
    setWidgets(newWidgets)
    // Save to localStorage
    localStorage.setItem('dashboard-widgets', JSON.stringify(newWidgets))
  }, [])

  const handleAddWidget = useCallback(() => {
    const newWidget: Widget = {
      id: Date.now().toString(),
      type: 'kpi',
      title: `New Widget ${widgets.length + 1}`,
      config: {},
      position: { x: 0, y: 0 },
      size: { width: 1, height: 1 }
    }
    setWidgets(prev => [...prev, newWidget])
  }, [widgets.length])

  return (
    <div className="dashboard">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="cards mb-8">
        {kpiMetrics.map((metric, index) => (
          <KPICard
            key={index}
            title={metric.title}
            value={metric.value}
            delta={metric.delta}
            icon={metric.icon}
            sparklineData={metric.sparklineData}
          />
        ))}
      </div>

      {/* Time Series Chart */}
      <div className="mb-8">
        <TimeSeriesChart
          data={timeSeriesData}
          title="Revenue & Orders Trend"
          height={400}
        />
      </div>

      {/* Widget Container */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Custom Widgets
        </h2>
        <WidgetContainer
          widgets={widgets}
          onWidgetsChange={handleWidgetsChange}
          onAddWidget={handleAddWidget}
        />
      </div>
    </div>
  )
}

export default Dashboard