import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Moon, Sun, Bell, Search } from 'lucide-react'
import { useThemeStore, useAppStore } from '../store'

const Header = () => {
  const { isDark, toggleTheme } = useThemeStore()
  const { notifications } = useAppStore()
  const [showNotifications, setShowNotifications] = useState(false)
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className={`fixed top-0 left-64 right-0 h-20 ${
        isDark
          ? 'bg-gradient-to-r from-dark-800/40 via-dark-800/30 to-dark-900/40 border-b border-white/10'
          : 'bg-gradient-to-r from-white/40 via-white/30 to-white/40 border-b border-slate-300'
      } backdrop-blur-xl shadow-lg z-30 px-8 flex items-center justify-between`}
    >
      {/* Search Bar */}
      <div className="flex-1 max-w-lg">
        <div className={`flex items-center gap-3 px-4 py-3 rounded-lg ${
          isDark
            ? 'bg-white/10 border border-white/10 hover:bg-white/15'
            : 'bg-white border border-slate-300 hover:bg-white'
        } transition-all`}>
          <Search size={18} className={isDark ? 'text-gray-400' : 'text-slate-700'} />
          <input
            type="text"
            placeholder="Qidiruv..."
            className={`bg-transparent outline-none w-full text-sm ${
              isDark
                ? 'text-white placeholder-gray-400'
                : 'text-gray-900 placeholder-gray-500'
            }`}
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4 ml-8">
        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className={`p-3 rounded-lg transition-all ${
            isDark
              ? 'bg-white/10 hover:bg-white/20 text-yellow-400'
              : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
          }`}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>

        {/* Notifications */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-3 rounded-lg transition-all relative ${
              isDark
                ? 'bg-white/10 hover:bg-white/20 text-gray-200'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
            }`}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
              >
                {unreadCount}
              </motion.span>
            )}
          </motion.button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`absolute right-0 mt-2 w-80 rounded-lg shadow-xl ${
                isDark
                  ? 'bg-dark-800 border border-white/10'
                  : 'bg-white border border-slate-300'
              } p-4 space-y-3 z-50`}
            >
              <h3 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>Bildirishnomalar</h3>
              {notifications.map((notif) => (
                <motion.div
                  key={notif.id}
                  whileHover={{ x: 4 }}
                  className={`text-sm p-3 rounded ${
                    isDark
                      ? 'bg-white/5 hover:bg-white/10 text-gray-200'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                  } transition-all`}
                >
                  <p className="font-medium">{notif.text}</p>
                  <p className={`text-xs mt-1 ${isDark ? 'text-slate-700' : 'text-slate-700'}`}>{notif.time}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* User Avatar */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-lg font-bold text-white shadow-lg"
        >
          FR
        </motion.button>
      </div>
    </motion.header>
  )
}

export default Header
