import React, { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark' | 'premium'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

interface ThemeProviderProps {
  children: React.ReactNode
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = localStorage.getItem('theme')
    return (stored as Theme) || 'premium' // Default to premium theme
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)
    
    // Remove all theme classes first
    document.documentElement.classList.remove('dark', 'light', 'premium')
    
    // Add the current theme class
    document.documentElement.classList.add(theme)
    
    // Apply premium theme styles
    if (theme === 'premium') {
      document.documentElement.style.setProperty('--color-bg-primary', '#0A192F')
      document.documentElement.style.setProperty('--color-text-primary', '#EAEAEA')
      document.documentElement.style.setProperty('--color-accent', '#D4AF37')
      document.documentElement.style.setProperty('--color-secondary', '#2EC4B6')
    } else if (theme === 'dark') {
      document.documentElement.style.setProperty('--color-bg-primary', '#111827')
      document.documentElement.style.setProperty('--color-text-primary', '#f9fafb')
      document.documentElement.style.setProperty('--color-accent', '#3b82f6')
      document.documentElement.style.setProperty('--color-secondary', '#60a5fa')
    } else {
      document.documentElement.style.setProperty('--color-bg-primary', '#ffffff')
      document.documentElement.style.setProperty('--color-text-primary', '#111827')
      document.documentElement.style.setProperty('--color-accent', '#3b82f6')
      document.documentElement.style.setProperty('--color-secondary', '#60a5fa')
    }
  }, [theme])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
  }

  const toggleTheme = () => {
    setThemeState(prev => {
      if (prev === 'light') return 'dark'
      if (prev === 'dark') return 'premium'
      return 'light'
    })
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}