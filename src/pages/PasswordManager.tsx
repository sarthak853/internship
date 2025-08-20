import React, { useState, useEffect } from 'react'
import { FiLock, FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff, FiSearch, FiSave, FiX, FiCopy } from 'react-icons/fi'
import passwordDatabase from '../services/PasswordDatabase'

interface StoredPassword {
  id: string
  title: string
  username: string
  password: string
  url?: string
  notes?: string
  category?: string
  createdAt: number
  updatedAt: number
}

interface PasswordFormData {
  title: string
  username: string
  password: string
  url: string
  notes: string
  category: string
}

const PasswordManager: React.FC = () => {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [masterPassword, setMasterPassword] = useState('')
  const [passwords, setPasswords] = useState<StoredPassword[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingPasswordId, setEditingPasswordId] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({})
  const [formData, setFormData] = useState<PasswordFormData>({
    title: '',
    username: '',
    password: '',
    url: '',
    notes: '',
    category: ''
  })
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  // Check if database is already unlocked
  useEffect(() => {
    if (passwordDatabase.isUnlocked()) {
      setIsUnlocked(true)
      loadPasswords()
    }
  }, [])

  const loadPasswords = () => {
    const allPasswords = passwordDatabase.getAllPasswords()
    setPasswords(allPasswords)
  }

  const handleUnlock = () => {
    if (!masterPassword) {
      setError('Please enter your master password')
      return
    }

    const success = passwordDatabase.initialize(masterPassword)
    if (success) {
      setIsUnlocked(true)
      setMasterPassword('')
      setError('')
      loadPasswords()
    } else {
      setError('Invalid master password')
    }
  }

  const handleLock = () => {
    passwordDatabase.lock()
    setIsUnlocked(false)
    setPasswords([])
    setShowAddForm(false)
    setEditingPasswordId(null)
  }

  const handleSearch = () => {
    if (!searchQuery) {
      loadPasswords()
      return
    }

    const results = passwordDatabase.searchPasswords(searchQuery)
    setPasswords(results)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const resetForm = () => {
    setFormData({
      title: '',
      username: '',
      password: '',
      url: '',
      notes: '',
      category: ''
    })
    setShowAddForm(false)
    setEditingPasswordId(null)
  }

  const handleAddPassword = () => {
    if (!formData.title || !formData.username || !formData.password) {
      setError('Title, username and password are required')
      return
    }

    const newPassword = passwordDatabase.addPassword(formData)
    if (newPassword) {
      loadPasswords()
      resetForm()
      setSuccessMessage('Password added successfully')
      setTimeout(() => setSuccessMessage(''), 3000)
    } else {
      setError('Failed to add password')
    }
  }

  const handleEditPassword = (password: StoredPassword) => {
    setFormData({
      title: password.title,
      username: password.username,
      password: password.password,
      url: password.url || '',
      notes: password.notes || '',
      category: password.category || ''
    })
    setEditingPasswordId(password.id)
    setShowAddForm(true)
  }

  const handleUpdatePassword = () => {
    if (!editingPasswordId) return

    if (!formData.title || !formData.username || !formData.password) {
      setError('Title, username and password are required')
      return
    }

    const updatedPassword = passwordDatabase.updatePassword(editingPasswordId, formData)
    if (updatedPassword) {
      loadPasswords()
      resetForm()
      setSuccessMessage('Password updated successfully')
      setTimeout(() => setSuccessMessage(''), 3000)
    } else {
      setError('Failed to update password')
    }
  }

  const handleDeletePassword = (id: string) => {
    if (window.confirm('Are you sure you want to delete this password?')) {
      const success = passwordDatabase.deletePassword(id)
      if (success) {
        loadPasswords()
        setSuccessMessage('Password deleted successfully')
        setTimeout(() => setSuccessMessage(''), 3000)
      } else {
        setError('Failed to delete password')
      }
    }
  }

  const togglePasswordVisibility = (id: string) => {
    setShowPassword(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setSuccessMessage('Copied to clipboard')
    setTimeout(() => setSuccessMessage(''), 1500)
  }

  const filteredPasswords = searchQuery
    ? passwords.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : passwords

  if (!isUnlocked) {
    return (
      <div className="p-6 max-w-md mx-auto">
        <div className="flex items-center justify-center mb-6">
          <FiLock className="w-8 h-8 text-primary-600 mr-2" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white premium:text-platinum">Password Manager</h1>
        </div>
        
        <div className="bg-white dark:bg-gray-800 premium:bg-navy rounded-lg shadow-sm p-6">
          <p className="mb-4 text-gray-600 dark:text-gray-400 premium:text-platinum/70">
            Enter your master password to access your secure password database.
          </p>
          
          {error && (
            <div className="mb-4 p-2 bg-red-100 text-red-700 rounded-md">
              {error}
            </div>
          )}
          
          <div className="mb-4">
            <label htmlFor="masterPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 premium:text-platinum/70 mb-1">
              Master Password
            </label>
            <input
              type="password"
              id="masterPassword"
              value={masterPassword}
              onChange={(e) => setMasterPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Enter master password"
            />
          </div>
          
          <button
            onClick={handleUnlock}
            className="w-full px-4 py-2 text-white bg-primary-600 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 premium:bg-gradient-to-r premium:from-teal premium:to-gold premium:hover:shadow-premium"
          >
            Unlock
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <FiLock className="w-6 h-6 text-primary-600 mr-2" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white premium:text-platinum">Password Manager</h1>
        </div>
        
        <button
          onClick={handleLock}
          className="px-3 py-1 text-sm text-white bg-gray-600 rounded-md hover:bg-gray-700"
        >
          Lock
        </button>
      </div>
      
      {successMessage && (
        <div className="mb-4 p-2 bg-green-100 text-green-700 rounded-md">
          {successMessage}
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-2 bg-red-100 text-red-700 rounded-md">
          {error}
        </div>
      )}
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Password List */}
        <div className="w-full md:w-2/3">
          <div className="bg-white dark:bg-gray-800 premium:bg-navy rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white premium:text-platinum">
                Your Passwords
              </h2>
              <button
                onClick={() => {
                  setShowAddForm(true)
                  setEditingPasswordId(null)
                  setFormData({
                    title: '',
                    username: '',
                    password: '',
                    url: '',
                    notes: '',
                    category: ''
                  })
                }}
                className="flex items-center px-3 py-1 text-sm text-white bg-primary-600 rounded-md hover:bg-primary-700"
              >
                <FiPlus className="w-4 h-4 mr-1" />
                Add New
              </button>
            </div>
            
            <div className="mb-4 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search passwords..."
                className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
              <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
            </div>
            
            {filteredPasswords.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 premium:text-platinum/70 text-center py-4">
                No passwords found. Add your first password using the button above.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 premium:divide-charcoal">
                  <thead>
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70 uppercase tracking-wider">Title</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70 uppercase tracking-wider">Username</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70 uppercase tracking-wider">Password</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70 uppercase tracking-wider">Category</th>
                      <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 dark:text-gray-400 premium:text-platinum/70 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700 premium:divide-charcoal">
                    {filteredPasswords.map((password) => (
                      <tr key={password.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 premium:hover:bg-charcoal/30">
                        <td className="px-4 py-2 text-sm text-gray-900 dark:text-white premium:text-platinum">{password.title}</td>
                        <td className="px-4 py-2 text-sm text-gray-900 dark:text-white premium:text-platinum">
                          <div className="flex items-center">
                            <span>{password.username}</span>
                            <button 
                              onClick={() => copyToClipboard(password.username)}
                              className="ml-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                              title="Copy username"
                            >
                              <FiCopy className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900 dark:text-white premium:text-platinum">
                          <div className="flex items-center">
                            <span>{showPassword[password.id] ? password.password : '••••••••'}</span>
                            <button 
                              onClick={() => togglePasswordVisibility(password.id)}
                              className="ml-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                              title={showPassword[password.id] ? 'Hide password' : 'Show password'}
                            >
                              {showPassword[password.id] ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                            </button>
                            <button 
                              onClick={() => copyToClipboard(password.password)}
                              className="ml-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                              title="Copy password"
                            >
                              <FiCopy className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-2 text-sm text-gray-900 dark:text-white premium:text-platinum">
                          {password.category || '-'}
                        </td>
                        <td className="px-4 py-2 text-sm text-right">
                          <button
                            onClick={() => handleEditPassword(password)}
                            className="text-blue-600 hover:text-blue-800 mr-2"
                            title="Edit"
                          >
                            <FiEdit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeletePassword(password.id)}
                            className="text-red-600 hover:text-red-800"
                            title="Delete"
                          >
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
        
        {/* Password Form */}
        {showAddForm && (
          <div className="w-full md:w-1/3">
            <div className="bg-white dark:bg-gray-800 premium:bg-navy rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white premium:text-platinum">
                  {editingPasswordId ? 'Edit Password' : 'Add New Password'}
                </h2>
                <button
                  onClick={resetForm}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 premium:text-platinum/70 mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="e.g. Gmail Account"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 premium:text-platinum/70 mb-1">
                    Username/Email *
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="username@example.com"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 premium:text-platinum/70 mb-1">
                    Password *
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="Enter password"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 premium:text-platinum/70 mb-1">
                    Website URL
                  </label>
                  <input
                    type="url"
                    id="url"
                    name="url"
                    value={formData.url}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="https://example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 premium:text-platinum/70 mb-1">
                    Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="">Select a category</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Email">Email</option>
                    <option value="Banking">Banking</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Work">Work</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 premium:text-platinum/70 mb-1">
                    Notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="Additional notes..."
                  ></textarea>
                </div>
                
                <button
                  onClick={editingPasswordId ? handleUpdatePassword : handleAddPassword}
                  className="w-full flex items-center justify-center px-4 py-2 text-white bg-primary-600 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 premium:bg-gradient-to-r premium:from-teal premium:to-gold premium:hover:shadow-premium"
                >
                  <FiSave className="w-4 h-4 mr-2" />
                  {editingPasswordId ? 'Update Password' : 'Save Password'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PasswordManager