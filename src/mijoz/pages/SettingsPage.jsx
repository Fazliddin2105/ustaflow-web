import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Bell, Lock, LogOut, ChevronRight, Camera, Edit2 } from 'lucide-react'
import { useThemeStore } from '../store'

const SettingsPage = () => {
  const { isDark, toggleTheme } = useThemeStore()
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [emailNotifications, setEmailNotifications] = useState(true)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 max-w-2xl"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Sozlamalar
        </h1>
        <p className={isDark ? 'text-gray-400' : 'text-slate-800'}>
          Profil va applikatsiya sozlamalarini boshqaring
        </p>
      </motion.div>

      {/* Profile Section */}
      <motion.div
        variants={itemVariants}
        className={`p-8 rounded-xl backdrop-blur-md border ${
          isDark
            ? 'bg-white/5 border-white/10'
            : 'bg-white border-slate-300'
        }`}
      >
        <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Profil Ma'lumotlari
        </h2>

        <div className="space-y-4">
          {/* Avatar */}
          <div className="flex items-center gap-4 pb-6 border-b border-white/10">
            <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-3xl">
              👤
            </div>
            <div className="flex-1">
              <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Farid Karim
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                farid.karim@email.com
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-3 rounded-lg transition-all ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20'
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              <Camera size={20} />
            </motion.button>
          </div>

          {/* Profile Fields */}
          {[
            { label: 'To\'liq Ism', value: 'Farid Karim', icon: User },
            { label: 'Email', value: 'farid.karim@email.com', icon: '📧' },
            { label: 'Telefon', value: '+998901234567', icon: '📱' },
            { label: 'Shahar', value: 'Tashkent', icon: '📍' },
          ].map((field, idx) => (
            <motion.div
              key={idx}
              whileHover={{ x: 4 }}
              className="flex items-center justify-between py-3"
            >
              <div>
                <p className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                  {field.label}
                </p>
                <p className={`mt-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {field.value}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                className={`p-2 rounded-lg transition-all ${
                  isDark
                    ? 'hover:bg-white/10'
                    : 'hover:bg-gray-100'
                }`}
              >
                <Edit2 size={18} />
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Save Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-6 px-4 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all"
        >
          O'zgarishni Saqlash
        </motion.button>
      </motion.div>

      {/* Notifications Section */}
      <motion.div
        variants={itemVariants}
        className={`p-8 rounded-xl backdrop-blur-md border ${
          isDark
            ? 'bg-white/5 border-white/10'
            : 'bg-white border-slate-300'
        }`}
      >
        <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Bildirishnomalar
        </h2>

        <div className="space-y-4">
          {[
            { label: 'Push Bildirishnomalar', icon: Bell, enabled: notificationsEnabled, setter: setNotificationsEnabled },
            { label: 'Email Bildirishnomalar', icon: '📧', enabled: emailNotifications, setter: setEmailNotifications },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ x: 4 }}
              className={`flex items-center justify-between p-4 rounded-lg transition-all ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="text-lg">{typeof item.icon === 'string' ? item.icon : <item.icon size={20} />}</div>
                <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {item.label}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => item.setter(!item.enabled)}
                className={`relative w-12 h-6 rounded-full transition-all ${
                  item.enabled
                    ? 'bg-blue-600'
                    : isDark ? 'bg-white/20' : 'bg-gray-400'
                }`}
              >
                <motion.div
                  animate={{ x: item.enabled ? 28 : 4 }}
                  className="absolute top-1 w-4 h-4 bg-white rounded-full"
                />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Theme Section */}
      <motion.div
        variants={itemVariants}
        className={`p-8 rounded-xl backdrop-blur-md border ${
          isDark
            ? 'bg-white/5 border-white/10'
            : 'bg-white border-slate-300'
        }`}
      >
        <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Tashqi Ko'rinish
        </h2>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={toggleTheme}
          className={`w-full flex items-center justify-between p-4 rounded-lg transition-all ${
            isDark
              ? 'bg-white/5 hover:bg-white/10 border border-white/10'
              : 'bg-gray-100 hover:bg-gray-200 border border-slate-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="text-2xl">{isDark ? '🌙' : '☀️'}</div>
            <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {isDark ? 'Tungi Rejim' : 'Kunduzgi Rejim'}
            </p>
          </div>
          <ChevronRight size={20} />
        </motion.button>

        <p className={`text-sm mt-4 ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
          {isDark 
            ? '🌙 Tungi rejim aktiv. Kunduzgi rejimga o\'tish uchun bosing.' 
            : '☀️ Kunduzgi rejim aktiv. Tungi rejimga o\'tish uchun bosing.'}
        </p>
      </motion.div>

      {/* Security Section */}
      <motion.div
        variants={itemVariants}
        className={`p-8 rounded-xl backdrop-blur-md border ${
          isDark
            ? 'bg-white/5 border-white/10'
            : 'bg-white border-slate-300'
        }`}
      >
        <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Xavfsizlik
        </h2>

        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center justify-between p-4 rounded-lg transition-all ${
              isDark
                ? 'bg-white/5 hover:bg-white/10'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <Lock size={20} />
              <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Parolni O'zgartirish
              </p>
            </div>
            <ChevronRight size={20} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center justify-between p-4 rounded-lg transition-all ${
              isDark
                ? 'bg-white/5 hover:bg-white/10'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <p className="text-xl">🔐</p>
              <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Ikki Faktorli Autentifikatsiya
              </p>
            </div>
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </motion.div>

      {/* Logout Section */}
      <motion.div
        variants={itemVariants}
        className="mt-8"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-bold transition-all border-2 ${
            isDark
              ? 'border-red-600/50 text-red-400 hover:bg-red-900/20'
              : 'border-red-600 text-red-600 hover:bg-red-50'
          }`}
        >
          <LogOut size={20} />
          Akkauntdan Chiqish
        </motion.button>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        variants={itemVariants}
        className={`p-8 rounded-xl backdrop-blur-md border-2 ${
          isDark
            ? 'bg-red-900/10 border-red-600/20'
            : 'bg-red-50 border-red-200'
        }`}
      >
        <h2 className={`text-xl font-bold mb-4 text-red-600`}>
          Xavfli Zona
        </h2>
        <p className={`text-sm mb-4 ${isDark ? 'text-red-300' : 'text-red-700'}`}>
          Quyidagi amallar qaytarilmaydi. Ehtiyot bo'ling!
        </p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full px-4 py-3 rounded-lg border-2 border-red-600 text-red-600 font-semibold hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        >
          Akkauntni O'chirish
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

export default SettingsPage
