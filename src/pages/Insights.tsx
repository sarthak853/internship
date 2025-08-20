import React, { useState } from 'react'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import { ColDef } from 'ag-grid-community'
import { FiFilter, FiDownload } from 'react-icons/fi'

interface CohortData {
  cohortDate: string
  customerCount: number
  retentionRate: number
  ltv: number
  topProducts: string[]
}

// Sample cohort data
const sampleCohortData: CohortData[] = [
  {
    cohortDate: '2024-01',
    customerCount: 150,
    retentionRate: 85.2,
    ltv: 245.50,
    topProducts: ['Product A', 'Product B', 'Product C']
  },
  {
    cohortDate: '2024-02',
    customerCount: 180,
    retentionRate: 78.9,
    ltv: 198.75,
    topProducts: ['Product B', 'Product D', 'Product A']
  },
  {
    cohortDate: '2024-03',
    customerCount: 220,
    retentionRate: 82.1,
    ltv: 267.30,
    topProducts: ['Product C', 'Product A', 'Product E']
  },
  {
    cohortDate: '2024-04',
    customerCount: 195,
    retentionRate: 79.5,
    ltv: 223.80,
    topProducts: ['Product A', 'Product F', 'Product B']
  },
  {
    cohortDate: '2024-05',
    customerCount: 240,
    retentionRate: 88.7,
    ltv: 289.45,
    topProducts: ['Product E', 'Product A', 'Product C']
  }
]

interface RFMFilters {
  recency: [number, number]
  frequency: [number, number]
  monetary: [number, number]
  dateRange: [string, string]
}

const Insights: React.FC = () => {
  const [activeTab, setActiveTab] = useState('cohort');
  const [selectedCohort, setSelectedCohort] = useState<CohortData | null>(null)
  const [filters, setFilters] = useState<RFMFilters>({
    recency: [0, 365],
    frequency: [1, 50],
    monetary: [0, 1000],
    dateRange: ['2024-01-01', '2024-12-31']
  })

  const columnDefs: ColDef[] = [
    {
      headerName: 'Cohort Date',
      field: 'cohortDate',
      sortable: true,
      filter: true,
      width: 120
    },
    {
      headerName: 'Customers',
      field: 'customerCount',
      sortable: true,
      filter: 'agNumberColumnFilter',
      width: 120,
      cellRenderer: (params: any) => params.value.toLocaleString()
    },
    {
      headerName: 'Retention %',
      field: 'retentionRate',
      sortable: true,
      filter: 'agNumberColumnFilter',
      width: 130,
      cellRenderer: (params: any) => `${params.value.toFixed(1)}%`,
      cellStyle: (params: any) => ({
        color: params.value > 80 ? '#10b981' : params.value > 70 ? '#f59e0b' : '#ef4444'
      })
    },
    {
      headerName: 'LTV',
      field: 'ltv',
      sortable: true,
      filter: 'agNumberColumnFilter',
      width: 120,
      cellRenderer: (params: any) => `$${params.value.toFixed(2)}`
    },
    {
      headerName: 'Top Products',
      field: 'topProducts',
      width: 200,
      cellRenderer: (params: any) => params.value.slice(0, 2).join(', ') + '...'
    }
  ]

  const defaultColDef = {
    resizable: true,
    sortable: true,
    filter: true,
  }

  const onRowClicked = (event: any) => {
    setSelectedCohort(event.data)
  }

  const handleExport = () => {
    // Export functionality would be implemented here
    console.log('Exporting cohort data...')
  }

  return (
    <div className="p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white premium:text-platinum">Insights</h1>
        <div className="flex space-x-2">
          <button className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-700 premium:bg-charcoal/30 premium:text-platinum premium:border-charcoal premium:hover:bg-charcoal/50">
            <FiFilter className="w-4 h-4 mr-2" />
            Filter
          </button>
          <button className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-700 premium:bg-charcoal/30 premium:text-platinum premium:border-charcoal premium:hover:bg-charcoal/50">
            <FiDownload className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 premium:border-charcoal mb-6">
        <button
          onClick={() => setActiveTab('cohort')}
          className={`px-4 py-2 text-sm font-medium ${activeTab === 'cohort' 
            ? 'text-primary-600 border-b-2 border-primary-600 dark:text-primary-400 dark:border-primary-400 premium:text-teal premium:border-teal' 
            : 'text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 premium:text-platinum/70 premium:hover:text-platinum'}`}
        >
          Cohort Analysis
        </button>
        <button
          onClick={() => setActiveTab('rfm')}
          className={`px-4 py-2 text-sm font-medium ${activeTab === 'rfm' 
            ? 'text-primary-600 border-b-2 border-primary-600 dark:text-primary-400 dark:border-primary-400 premium:text-teal premium:border-teal' 
            : 'text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 premium:text-platinum/70 premium:hover:text-platinum'}`}
        >
          RFM Segments
        </button>
      </div>

      {/* Content Container */}
      {activeTab === 'cohort' && (
        <div className="bg-white dark:bg-gray-800 premium:bg-navy rounded-lg shadow-sm p-6 mb-6">
            </div>
      )}

      {activeTab === 'rfm' && (
        <div className="bg-white dark:bg-gray-800 premium:bg-navy rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white premium:text-platinum">
            RFM Segmentation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-gray-50 dark:bg-gray-700 premium:bg-charcoal/30 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70">Champions</h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white premium:text-platinum">124</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 premium:text-platinum/70">High value, frequent buyers</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 premium:bg-charcoal/30 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70">Loyal Customers</h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white premium:text-platinum">86</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 premium:text-platinum/70">Regular buyers, good spend</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 premium:bg-charcoal/30 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70">At Risk</h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white premium:text-platinum">42</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 premium:text-platinum/70">Past buyers, declining activity</p>
            </div>
          </div>
          <p className="text-gray-500 dark:text-gray-400 premium:text-platinum/70 text-center">
            RFM analysis segments customers based on Recency, Frequency, and Monetary value
          </p>
        </div>
      )}

      {/* Selected Cohort Details */}
      {activeTab === 'cohort' && selectedCohort && (
        <div className="bg-white dark:bg-gray-800 premium:bg-navy rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white premium:text-platinum">
            Cohort: {selectedCohort.cohortDate}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 dark:bg-gray-700 premium:bg-charcoal/30 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70">Customer Count</h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white premium:text-platinum">{selectedCohort.customerCount}</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 premium:bg-charcoal/30 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70">Retention Rate</h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white premium:text-platinum">{selectedCohort.retentionRate}%</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 premium:bg-charcoal/30 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70">Lifetime Value</h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white premium:text-platinum">${selectedCohort.ltv.toFixed(2)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Insights