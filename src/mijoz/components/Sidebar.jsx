import React from 'react'
import { motion } from 'framer-motion'
import { 
  Home, 
  Plus, 
  Package, 
  Map, 
  CreditCard, 
  Settings,
  LogOut,
  Grid
} from 'lucide-react'
import { useAppStore, useThemeStore } from '../store'

const Sidebar = () => {
  const { currentPage, setCurrentPage } = useAppStore()
  const { isDark } = useThemeStore()

  const menuItems = [
    { id: 'home', label: 'Bosh Sahifa', icon: Home },
    { id: 'new-order', label: 'Yangi Buyurtma', icon: Plus },
    { id: 'my-orders', label: "Mening Buyurtmalarim", icon: Package },
    { id: 'services', label: 'Xizmatlar Katalogi', icon: Grid },
    { id: 'live-tracking', label: 'Live Tracking', icon: Map },
    { id: 'payments', label: "To'lovlarim", icon: CreditCard },
    { id: 'settings', label: 'Sozlamalar', icon: Settings },
  ]

  return (
    <motion.aside
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      className={`fixed left-0 top-0 h-screen w-64 ${
        isDark 
          ? 'bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900 border-r border-white/10' 
          : 'bg-gradient-to-b from-white via-gray-50 to-white border-r border-slate-300'
      } backdrop-blur-md shadow-2xl flex flex-col z-40`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <h1 className={`text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent`}>
          UstaFlow
        </h1>
        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-700'} mt-1`}>Mijoz Paneli</p>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-4 py-8 space-y-4">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id

          return (
            <motion.button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              whileHover={{ x: 8 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? isDark
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-400/30'
                    : 'bg-blue-100 text-blue-600 border border-blue-300'
                  : isDark
                  ? 'text-gray-300 hover:bg-white/5'
                  : 'text-slate-800 hover:bg-gray-100'
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="ml-auto w-1 h-6 bg-gradient-to-b from-blue-400 to-blue-600 rounded"
                />
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* User Profile Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={`m-4 p-4 rounded-lg ${
          isDark
            ? 'bg-white/5 border border-white/10 hover:bg-white/10'
            : 'bg-gray-100 border border-slate-300 hover:bg-gray-200'
        } transition-all duration-200 cursor-pointer`}
      >
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-xl`}>
            👤
          </div>
          <div>
            <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>Farid Karim</p>
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>+998901234567</p>
          </div>
        </div>
      </motion.div>

      {/* Logout Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`m-4 flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all ${
          isDark
            ? 'border border-red-900/30 text-red-400 hover:bg-red-900/20'
            : 'border border-red-200 text-red-600 hover:bg-red-50'
        }`}
      >
        <LogOut size={20} />
        <span className="text-sm font-medium">Chiqish</span>
      </motion.button>
    </motion.aside>
  )
}

export default Sidebar
