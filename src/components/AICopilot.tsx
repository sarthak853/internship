import React, { useState, useRef, useEffect } from 'react'
import { FiSend, FiPaperclip, FiUser, FiLoader } from 'react-icons/fi'
import { FiMessageCircle as FiBot } from 'react-icons/fi'
import clsx from 'clsx'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  isStreaming?: boolean
}

interface QuickAction {
  id: string
  label: string
  prompt: string
  icon?: React.ComponentType<{ className?: string }>
}

const quickActions: QuickAction[] = [
  {
    id: '1',
    label: 'Analyze Revenue Trends',
    prompt: 'Can you analyze the revenue trends for the last 6 months and identify any patterns?'
  },
  {
    id: '2',
    label: 'Customer Segmentation',
    prompt: 'Help me understand our customer segments and their behavior patterns.'
  },
  {
    id: '3',
    label: 'Product Performance',
    prompt: 'Which products are performing best and what factors contribute to their success?'
  },
  {
    id: '4',
    label: 'Cohort Analysis',
    prompt: 'Explain the cohort analysis results and what actions we should take.'
  }
]

interface AICopilotProps {
  isOpen: boolean
  onClose: () => void
  contextData?: any
}

const AICopilot: React.FC<AICopilotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Hi! I\'m your AI analytics copilot. I can help you understand your data, identify trends, and provide actionable insights. What would you like to explore today?',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: content.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate AI response with streaming
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: '',
        timestamp: new Date(),
        isStreaming: true
      }

      setMessages(prev => [...prev, assistantMessage])

      // Simulate streaming response
      const fullResponse = `Based on your query about "${content}", I can see some interesting patterns in your data. Here are my key insights:

1. **Revenue Analysis**: Your revenue has shown a consistent upward trend over the past quarter, with a 15.3% increase compared to the previous period.

2. **Customer Behavior**: The cohort analysis reveals that customers acquired in Q1 have a 23% higher retention rate than previous quarters.

3. **Product Performance**: Your top-performing products show strong correlation with seasonal trends and marketing campaigns.

4. **Recommendations**: 
   - Focus on the high-performing customer segments
   - Optimize inventory for trending products
   - Consider expanding successful marketing strategies

Would you like me to dive deeper into any of these areas?`

      let currentIndex = 0
      const streamInterval = setInterval(() => {
        if (currentIndex < fullResponse.length) {
          const chunk = fullResponse.slice(0, currentIndex + 10)
          setMessages(prev => prev.map(msg => 
            msg.id === assistantMessage.id 
              ? { ...msg, content: chunk }
              : msg
          ))
          currentIndex += 10
        } else {
          setMessages(prev => prev.map(msg => 
            msg.id === assistantMessage.id 
              ? { ...msg, isStreaming: false }
              : msg
          ))
          setIsLoading(false)
          clearInterval(streamInterval)
        }
      }, 50)
    }, 1000)
  }

  const handleQuickAction = (action: QuickAction) => {
    handleSendMessage(action.prompt)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(inputValue)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
              <FiBot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                AI Analytics Copilot
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Your intelligent data assistant
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={clsx(
                'flex items-start space-x-3',
                message.type === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.type === 'assistant' && (
                <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <FiBot className="w-4 h-4 text-white" />
                </div>
              )}
              
              <div
                className={clsx(
                  'max-w-[70%] rounded-lg px-4 py-2',
                  message.type === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                )}
              >
                <div className="whitespace-pre-wrap text-sm">
                  {message.content}
                  {message.isStreaming && (
                    <span className="inline-block w-2 h-4 bg-current animate-pulse ml-1" />
                  )}
                </div>
                <div className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>

              {message.type === 'user' && (
                <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <FiUser className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}
          
          {isLoading && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                <FiLoader className="w-4 h-4 text-white animate-spin" />
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg px-4 py-2">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  AI is thinking...
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <button
                key={action.id}
                onClick={() => handleQuickAction(action)}
                className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
              <FiPaperclip className="w-5 h-5" />
            </button>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about your data..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
              disabled={isLoading}
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim() || isLoading}
              className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <FiSend className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AICopilot