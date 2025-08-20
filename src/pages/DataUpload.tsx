import React, { useState, useCallback, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import { FiUpload, FiFileText, FiCheckCircle, FiAlertCircle, FiBarChart2, FiDatabase } from 'react-icons/fi'
import Papa from 'papaparse'
import TimeSeriesChart from '../components/TimeSeriesChart'

// Sample data structures
interface FinancialData {
  date: string
  revenue: number
  expenses: number
  profit: number
}

interface ProductData {
  product_id: string
  product_name: string
  category: string
  price_inr: number
  stock: number
  sales_count: number
  rating: number
}

type SampleData = FinancialData | ProductData

// Sample financial data for demonstration
const sampleFinancialData: FinancialData[] = [
  { date: '2024-01', revenue: 45000, expenses: 32000, profit: 13000 },
  { date: '2024-02', revenue: 47000, expenses: 33000, profit: 14000 },
  { date: '2024-03', revenue: 49000, expenses: 34000, profit: 15000 },
  { date: '2024-04', revenue: 51000, expenses: 35000, profit: 16000 },
  { date: '2024-05', revenue: 52300, expenses: 36000, profit: 16300 },
]

// Sample Indian product data with prices in INR
const sampleIndianProductData: ProductData[] = [
  { product_id: 'P001', product_name: 'Basmati Rice (5kg)', category: 'Groceries', price_inr: 549, stock: 120, sales_count: 45, rating: 4.7 },
  { product_id: 'P002', product_name: 'Masala Chai (250g)', category: 'Beverages', price_inr: 199, stock: 85, sales_count: 62, rating: 4.8 },
  { product_id: 'P003', product_name: 'Cotton Kurta (Men)', category: 'Clothing', price_inr: 899, stock: 45, sales_count: 18, rating: 4.2 },
  { product_id: 'P004', product_name: 'Handloom Saree', category: 'Clothing', price_inr: 2499, stock: 30, sales_count: 12, rating: 4.9 },
  { product_id: 'P005', product_name: 'Stainless Steel Tiffin Box', category: 'Kitchen', price_inr: 649, stock: 75, sales_count: 38, rating: 4.5 },
  { product_id: 'P006', product_name: 'Ayurvedic Hair Oil (200ml)', category: 'Beauty', price_inr: 349, stock: 95, sales_count: 57, rating: 4.6 },
  { product_id: 'P007', product_name: 'Sandalwood Incense Sticks', category: 'Home', price_inr: 129, stock: 150, sales_count: 89, rating: 4.4 },
  { product_id: 'P008', product_name: 'Copper Water Bottle', category: 'Kitchen', price_inr: 799, stock: 60, sales_count: 25, rating: 4.3 },
  { product_id: 'P009', product_name: 'Spice Box (Masala Dabba)', category: 'Kitchen', price_inr: 899, stock: 40, sales_count: 22, rating: 4.7 },
  { product_id: 'P010', product_name: 'Handcrafted Leather Wallet', category: 'Accessories', price_inr: 749, stock: 55, sales_count: 31, rating: 4.5 },
]

// Default sample data
const sampleData = sampleFinancialData

// CSV template structures
const financialCsvTemplate = `date,revenue,expenses,profit
2024-01,45000,32000,13000
2024-02,47000,33000,14000
2024-03,49000,34000,15000
2024-04,51000,35000,16000
2024-05,52300,36000,16300`

const productCsvTemplate = `product_id,product_name,category,price_inr,stock,sales_count,rating
P001,Basmati Rice (5kg),Groceries,549,120,45,4.7
P002,Masala Chai (250g),Beverages,199,85,62,4.8
P003,Cotton Kurta (Men),Clothing,899,45,18,4.2
P004,Handloom Saree,Clothing,2499,30,12,4.9
P005,Stainless Steel Tiffin Box,Kitchen,649,75,38,4.5`

// Default CSV template
const csvTemplate = financialCsvTemplate

const DataUpload: React.FC = () => {
  const [uploadedData, setUploadedData] = useState<any[] | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showSampleData, setShowSampleData] = useState(false)
  const [dataType, setDataType] = useState<'financial' | 'product'>('financial')
  const [animateChart, setAnimateChart] = useState(false)

  // Handle file drop
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return
    
    const file = acceptedFiles[0]
    setIsProcessing(true)
    setError(null)
    
    // Parse CSV file
    Papa.parse(file, {
      header: true,
      complete: (results) => {
        try {
          // Validate and transform the data
          const parsedData = results.data.map((row: any) => ({
            date: row.date,
            revenue: parseFloat(row.revenue),
            expenses: parseFloat(row.expenses),
            profit: parseFloat(row.profit)
          })) as SampleData[]
          
          setUploadedData(parsedData)
          setIsProcessing(false)
        } catch (err) {
          setError('Error processing file. Please ensure it matches the required format.')
          setIsProcessing(false)
        }
      },
      error: (error) => {
        setError(`Error parsing file: ${error.message}`)
        setIsProcessing(false)
      }
    })
  }, [])

  // Configure dropzone
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.csv']
    },
    maxFiles: 1
  })

  // Download CSV template
  const downloadTemplate = () => {
    const template = dataType === 'financial' ? financialCsvTemplate : productCsvTemplate
    const blob = new Blob([template], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = dataType === 'financial' ? 'financial_template.csv' : 'product_template.csv'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // Toggle sample data display
  const toggleSampleData = () => {
    const newShowSampleData = !showSampleData
    setShowSampleData(newShowSampleData)
    
    if (newShowSampleData) {
      // Show sample data based on selected data type
      setUploadedData(dataType === 'financial' ? sampleFinancialData : sampleIndianProductData)
      setAnimateChart(true)
    } else {
      // Clear data when hiding sample data
      setUploadedData(null)
      setAnimateChart(false)
    }
  }
  
  // Trigger animation when data changes
  useEffect(() => {
    if (uploadedData) {
      setAnimateChart(false)
      setTimeout(() => setAnimateChart(true), 100)
    }
  }, [uploadedData, dataType])
  
  // Switch data type
  const switchDataType = () => {
    setDataType(dataType === 'financial' ? 'product' : 'financial')
    setUploadedData(null)
    setShowSampleData(false)
  }

  // Prepare chart data
  const getChartData = () => {
    if (!uploadedData || uploadedData.length === 0) return []
    
    // Define gradient colors for a more modern look
    const blueGradient = {
      start: '#3b82f6',
      end: '#60a5fa'
    }
    
    const redGradient = {
      start: '#ef4444',
      end: '#f87171'
    }
    
    const greenGradient = {
      start: '#10b981',
      end: '#34d399'
    }

    if (dataType === 'financial' && 'revenue' in uploadedData[0]) {
      return [
        {
          label: 'Revenue',
          data: uploadedData.map(item => ({ x: item.date, y: item.revenue })),
          color: blueGradient.start,
          gradient: blueGradient,
          animate: animateChart
        },
        {
          label: 'Expenses',
          data: uploadedData.map(item => ({ x: item.date, y: item.expenses })),
          color: redGradient.start,
          gradient: redGradient,
          animate: animateChart
        },
        {
          label: 'Profit',
          data: uploadedData.map(item => ({ x: item.date, y: item.profit })),
          color: greenGradient.start,
          gradient: greenGradient,
          animate: animateChart
        }
      ]
    } else if (dataType === 'product' && 'price_inr' in uploadedData[0]) {
      return [
        {
          label: 'Price (INR)',
          data: uploadedData.map(item => ({ x: item.product_name, y: item.price_inr })),
          color: blueGradient.start,
          gradient: blueGradient,
          animate: animateChart
        },
        {
          label: 'Sales Count',
          data: uploadedData.map(item => ({ x: item.product_name, y: item.sales_count })),
          color: redGradient.start,
          gradient: redGradient,
          animate: animateChart
        },
        {
          label: 'Stock',
          data: uploadedData.map(item => ({ x: item.product_name, y: item.stock })),
          color: greenGradient.start,
          gradient: greenGradient,
          animate: animateChart
        }
      ]
    }
    
    return []
  }

  return (
    <div className="dashboard p-6 space-y-8 max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-primary-600 to-primary-400 premium:from-navy premium:to-charcoal rounded-xl premium:rounded-2xl shadow-lg premium:shadow-premium-lg p-6 text-white premium:border premium:border-gold/20 glass-card">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Data Upload & Analysis</h1>
            <p className="text-primary-100">Upload your data or use our sample datasets for visualization</p>
            
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => setDataType('financial')}
                className={`flex items-center px-4 py-2 rounded-lg premium:rounded-2xl transition-all duration-300 ${dataType === 'financial' 
                  ? 'bg-white text-primary-600 shadow-md transform scale-105 premium:bg-charcoal premium:text-gold premium:shadow-premium' 
                  : 'bg-primary-700/50 text-white hover:bg-primary-700/80 premium:bg-navy/50 premium:hover:bg-charcoal/80'}`}
              >
                <FiBarChart2 className={`mr-2 ${dataType === 'financial' ? 'text-primary-500' : ''}`} />
                Financial Data
              </button>
              <button
                onClick={() => setDataType('product')}
                className={`flex items-center px-4 py-2 rounded-lg premium:rounded-2xl transition-all duration-300 ${dataType === 'product' 
                  ? 'bg-white text-primary-600 shadow-md transform scale-105 premium:bg-charcoal premium:text-gold premium:shadow-premium' 
                  : 'bg-primary-700/50 text-white hover:bg-primary-700/80 premium:bg-navy/50 premium:hover:bg-charcoal/80'}`}
              >
                <FiDatabase className={`mr-2 ${dataType === 'product' ? 'text-primary-500' : ''}`} />
                Indian Product Data (INR)
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <button
              onClick={downloadTemplate}
              className="flex items-center px-4 py-2 text-sm font-medium bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg premium:rounded-2xl hover:bg-white/20 transition-colors duration-300 premium:border-gold/30 premium:hover:border-gold/50 btn-premium"
            >
              <FiFileText className="mr-2" />
              Download Template
            </button>
            <button
              onClick={toggleSampleData}
              className="flex items-center px-4 py-2 text-sm font-medium bg-white text-primary-600 rounded-lg premium:rounded-2xl hover:bg-primary-50 hover:text-primary-700 transition-colors duration-300 shadow-md premium:bg-gradient-to-r premium:from-charcoal premium:to-navy premium:text-gold premium:border premium:border-gold/50 premium:shadow-premium btn-premium"
            >
              {showSampleData ? <FiCheckCircle className="mr-2" /> : <FiBarChart2 className="mr-2" />}
              {showSampleData ? 'Hide Sample Data' : 'Show Sample Data'}
            </button>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`relative overflow-hidden border-2 border-dashed rounded-xl premium:rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 transform ${
          isDragActive 
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 premium:border-gold premium:bg-charcoal/30 scale-102 shadow-lg premium:shadow-premium' 
            : 'border-gray-300 dark:border-gray-700 premium:border-charcoal hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 premium:hover:border-gold/50 premium:hover:bg-charcoal/20 hover:shadow-md premium:hover:shadow-premium'
        } premium:glass-card`}
      >
        <input {...getInputProps()} />
        <div className={`transition-transform duration-500 ${isDragActive ? 'transform -translate-y-2' : ''}`}>
          <div className="bg-primary-100 dark:bg-primary-900/30 premium:bg-gradient-to-r premium:from-navy/50 premium:to-charcoal/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 premium:border premium:border-gold/20 premium:shadow-premium">
            <FiUpload className="h-10 w-10 text-primary-500 dark:text-primary-400 premium:text-gold animate-pulse-slow" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 premium:text-platinum">
            {isDragActive ? 'Drop your file here' : 'Upload your data'}
          </h3>
          <p className="mt-2 text-sm font-medium text-gray-700 dark:text-gray-300 premium:text-platinum/80">
            Drag & drop a CSV file here, or click to select
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 premium:text-platinum/60">
            {dataType === 'financial' 
              ? 'CSV file with columns: date, revenue, expenses, profit' 
              : 'CSV file with columns: product_id, product_name, category, price_inr, stock, sales_count, rating'}
          </p>
        </div>
        {isDragActive && (
          <div className="absolute inset-0 bg-primary-500/5 animate-pulse pointer-events-none"></div>
        )}
      </div>

      {/* Status Messages */}
      {isProcessing && (
        <div className="flex items-center justify-center p-5 bg-blue-50 text-blue-700 rounded-xl premium:rounded-2xl shadow-md dark:bg-blue-900/20 dark:text-blue-300 premium:bg-navy/30 premium:text-teal animate-pulse premium:border premium:border-teal/30 premium:shadow-premium glass-card">
          <div className="mr-3 animate-spin h-5 w-5 border-2 border-blue-600 premium:border-teal border-t-transparent rounded-full"></div>
          Processing your data...
        </div>
      )}

      {error && (
        <div className="flex items-center p-5 bg-red-50 text-red-700 rounded-xl premium:rounded-2xl shadow-md dark:bg-red-900/20 dark:text-red-300 premium:bg-charcoal/30 premium:text-red-400 premium:border premium:border-red-500/30 premium:shadow-premium glass-card">
          <FiAlertCircle className="mr-3 flex-shrink-0 h-5 w-5" />
          <div>
            <h4 className="font-medium">Error Processing Data</h4>
            <p className="text-sm text-red-600 dark:text-red-400 premium:text-red-300">{error}</p>
          </div>
        </div>
      )}

      {uploadedData && !isProcessing && !error && (
        <div className="flex items-center p-5 bg-green-50 text-green-700 rounded-xl premium:rounded-2xl shadow-md dark:bg-green-900/20 dark:text-green-300 premium:bg-charcoal/30 premium:text-teal premium:border premium:border-teal/30 premium:shadow-premium glass-card">
          <FiCheckCircle className="mr-3 flex-shrink-0 h-5 w-5 premium:text-teal" />
          <div>
            <h4 className="font-medium">Success!</h4>
            <p className="text-sm text-green-600 dark:text-green-400 premium:text-teal/80">
              Data loaded successfully! {uploadedData.length} records processed.
            </p>
          </div>
        </div>
      )}

      {/* Data Visualization */}
      {uploadedData && (
        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-800 premium:bg-navy rounded-xl premium:rounded-2xl shadow-lg premium:shadow-premium p-6 overflow-hidden premium:border premium:border-charcoal glass-card premium-chart">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white premium:text-platinum premium:bg-gradient-to-r premium:from-platinum premium:to-platinum/70 premium:bg-clip-text premium:text-transparent">
                {dataType === 'financial' ? 'Financial Performance' : 'Product Performance'}
              </h2>
              <div className="flex space-x-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 premium:bg-teal/20 premium:text-teal premium:border premium:border-teal/30">
                  <span className="w-2 h-2 mr-1 rounded-full bg-blue-500 premium:bg-teal"></span>
                  {dataType === 'financial' ? 'Revenue' : 'Price'}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300 premium:bg-red-500/20 premium:text-red-400 premium:border premium:border-red-500/30">
                  <span className="w-2 h-2 mr-1 rounded-full bg-red-500"></span>
                  {dataType === 'financial' ? 'Expenses' : 'Sales'}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 premium:bg-gold/20 premium:text-gold premium:border premium:border-gold/30">
                  <span className="w-2 h-2 mr-1 rounded-full bg-green-500 premium:bg-gold"></span>
                  {dataType === 'financial' ? 'Profit' : 'Stock'}
                </span>
              </div>
            </div>
            <div className="h-96 transition-all duration-500 ease-in-out">
              <TimeSeriesChart data={getChartData()} />
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-white dark:bg-gray-800 premium:bg-navy rounded-xl premium:rounded-2xl shadow-lg premium:shadow-premium overflow-hidden premium:border premium:border-charcoal glass-card">
            <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700 premium:border-charcoal/50 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white premium:text-platinum premium:bg-gradient-to-r premium:from-platinum premium:to-platinum/70 premium:bg-clip-text premium:text-transparent">Data Table</h2>
              <span className="px-3 py-1 bg-primary-100 text-primary-800 text-xs font-medium rounded-full dark:bg-primary-900/30 dark:text-primary-300 premium:bg-teal/20 premium:text-teal premium:border premium:border-teal/30">
                {uploadedData.length} Records
              </span>
            </div>
            <div className="overflow-x-auto">
              {dataType === 'financial' && 'revenue' in uploadedData[0] && (
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700 premium:bg-charcoal/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Revenue</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Expenses</th>
                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Profit</th>
                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Profit Margin</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 premium:bg-navy/50 divide-y divide-gray-200 dark:divide-gray-700 premium:divide-charcoal/30">
                    {uploadedData.map((row: any, index) => {
                      const profitMargin = (row.profit / row.revenue * 100).toFixed(2)
                      return (
                        <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-750 premium:hover:bg-charcoal/20 transition-colors duration-150">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white premium:text-platinum">{row.date}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 dark:text-blue-400 premium:text-teal font-medium">₹{row.revenue.toLocaleString()}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 dark:text-red-400 premium:text-red-400 font-medium">₹{row.expenses.toLocaleString()}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 dark:text-green-400 premium:text-gold font-medium">₹{row.profit.toLocaleString()}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 premium:bg-gold/20 premium:text-gold premium:border premium:border-gold/30">
                              {profitMargin}%
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              )}
              
              {dataType === 'product' && 'price_inr' in uploadedData[0] && (
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 premium:divide-charcoal/30">
                  <thead className="bg-gray-50 dark:bg-gray-700 premium:bg-charcoal/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">ID</th>
                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Product Name</th>
                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Category</th>
                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Price (INR)</th>
                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Stock</th>
                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Sales</th>
                       <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-300 premium:text-platinum/70 uppercase tracking-wider">Rating</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 premium:bg-navy/50 divide-y divide-gray-200 dark:divide-gray-700 premium:divide-charcoal/30">
                    {uploadedData.map((row: any, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-750 premium:hover:bg-charcoal/20 transition-colors duration-150">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white premium:text-platinum">{row.product_id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white premium:text-platinum">{row.product_name}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 premium:bg-charcoal/40 premium:text-platinum/80 premium:border premium:border-charcoal">
                            {row.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 dark:text-blue-400 premium:text-teal font-medium">₹{row.price_inr.toLocaleString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 dark:text-green-400 premium:text-gold font-medium">{row.stock}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 dark:text-red-400 premium:text-red-400 font-medium">{row.sales_count}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg key={i} className={`w-4 h-4 ${i < Math.floor(row.rating) ? 'text-yellow-400 premium:text-gold' : 'text-gray-300 dark:text-gray-600 premium:text-charcoal/40'}`} fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="ml-2 text-xs text-gray-600 dark:text-gray-400 premium:text-platinum/70">{row.rating}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DataUpload