import React from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from 'chart.js'
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi'
import clsx from 'clsx'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip)

interface KPICardProps {
  title: string
  value: string | number
  delta: string
  sparklineData?: number[]
  icon?: React.ComponentType<{ className?: string }>
  className?: string
}

const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  delta,
  sparklineData = [],
  icon: Icon,
  className
}) => {
  const isPositive = !delta.startsWith('-')
  
  const sparklineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
    elements: {
      point: { radius: 0 },
      line: { borderWidth: 2 },
    },
  }

  const sparklineChartData = {
    labels: sparklineData.map((_, i) => i),
    datasets: [
      {
        data: sparklineData,
        borderColor: isPositive ? '#10b981' : '#ef4444',
        backgroundColor: 'transparent',
        tension: 0.4,
      },
    ],
  }

  return (
    <div className={clsx(
      'bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow',
      className
    )}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {title}
        </h3>
        {Icon && <Icon className="w-5 h-5 text-gray-400" />}
      </div>
      
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {value}
          </p>
          <div className={clsx(
            'flex items-center text-sm font-medium',
            isPositive ? 'text-green-600' : 'text-red-600'
          )}>
            {isPositive ? (
              <FiTrendingUp className="w-4 h-4 mr-1" />
            ) : (
              <FiTrendingDown className="w-4 h-4 mr-1" />
            )}
            {delta}
          </div>
        </div>
        
        {sparklineData.length > 0 && (
          <div className="w-20 h-12">
            <Line data={sparklineChartData} options={sparklineOptions} />
          </div>
        )}
      </div>
    </div>
  )
}

export default KPICard