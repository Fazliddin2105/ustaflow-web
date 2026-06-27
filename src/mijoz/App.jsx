import React from 'react'
import { motion } from 'framer-motion'
import { useThemeStore, useAppStore } from './store'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

// Pages
import HomePage from './pages/HomePage'
import NewOrderPage from './pages/NewOrderPage'
import MyOrdersPage from './pages/MyOrdersPage'
import ServicesPage from './pages/ServicesPage'
import LiveTrackingPage from './pages/LiveTrackingPage'
import PaymentsPage from './pages/PaymentsPage'
import SettingsPage from './pages/SettingsPage'

function App() {
  const { isDark } = useThemeStore()
  const { currentPage } = useAppStore()

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'new-order':
        return <NewOrderPage />
      case 'my-orders':
        return <MyOrdersPage />
      case 'services':
        return <ServicesPage />
      case 'live-tracking':
        return <LiveTrackingPage />
      case 'payments':
        return <PaymentsPage />
      case 'settings':
        return <SettingsPage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark
        ? 'dark bg-dark-900 text-white'
        : 'bg-gray-50 text-gray-900'
    }`}>
      <Sidebar />
      <Header />
      
      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="ml-64 mt-20 p-8"
      >
        {renderPage()}
      </motion.main>
    </div>
  )
}

export default App
