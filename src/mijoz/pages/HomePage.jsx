import React from 'react'
import { motion } from 'framer-motion'
import { Plus, TrendingUp, CheckCircle, Clock } from 'lucide-react'
import { useThemeStore, useAppStore } from '../store'

const HomePage = () => {
  const { isDark } = useThemeStore()
  const { setCurrentPage, orders } = useAppStore()

  const stats = [
    {
      label: 'Faol buyurtmalar',
      value: '3',
      icon: Clock,
      color: 'from-blue-500 to-blue-700'
    },
    {
      label: 'Tugatilgan buyurtmalar',
      value: '24',
      icon: CheckCircle,
      color: 'from-emerald-500 to-green-700'
    },
    {
      label: 'Jami sarflandi (so\'m)',
      value: '12,450,000',
      icon: TrendingUp,
      color: 'from-violet-500 to-purple-700'
    }
  ]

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
      className="space-y-8"
    >
      {/* Welcome Section */}
      <motion.div
        variants={itemVariants}
        className={`relative overflow-hidden rounded-2xl p-8 shadow-lg ${
          isDark
            ? 'bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 border border-white/10'
            : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700'
        }`}
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <h2 className="text-4xl font-bold mb-2 text-white">Xush kelibsiz! 👋</h2>
        <p className="text-lg text-blue-50">Farid, yangi xizmat buyurtmasini boshlaymizmi?</p>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setCurrentPage('new-order')}
          className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl transition-all ${
            isDark
              ? 'bg-gradient-to-br from-blue-600/30 to-blue-500/20 border border-blue-400/30 hover:from-blue-600/40 hover:to-blue-500/30'
              : 'bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-300 hover:from-blue-200 hover:to-blue-100'
          }`}
        >
          <Plus size={32} className={isDark ? 'text-blue-300' : 'text-blue-600'} />
          <span className={`font-semibold text-center ${isDark ? 'text-blue-100' : 'text-blue-900'}`}>
            Yangi Buyurtma
          </span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setCurrentPage('my-orders')}
          className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl transition-all ${
            isDark
              ? 'bg-gradient-to-br from-purple-600/30 to-purple-500/20 border border-purple-400/30 hover:from-purple-600/40 hover:to-purple-500/30'
              : 'bg-gradient-to-br from-purple-100 to-purple-50 border border-purple-300 hover:from-purple-200 hover:to-purple-100'
          }`}
        >
          <TrendingUp size={32} className={isDark ? 'text-purple-300' : 'text-purple-600'} />
          <span className={`font-semibold text-center ${isDark ? 'text-purple-100' : 'text-purple-900'}`}>
            Mening Buyurtmalarim
          </span>
        </motion.button>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {stats.map((stat, idx) => {
          const IconComponent = stat.icon
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className={`p-6 rounded-xl backdrop-blur-md border transition-all ${
                isDark
                  ? 'bg-white/5 border-white/10 hover:bg-white/10'
                  : 'bg-white border-slate-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                    {stat.label}
                  </p>
                  <p className={`text-3xl font-bold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-lg`}>
                  <IconComponent size={24} className="text-white" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Recent Orders */}
      <motion.div
        variants={itemVariants}
        className={`rounded-xl backdrop-blur-md border ${
          isDark
            ? 'bg-white/5 border-white/10'
            : 'bg-white border-slate-300'
        } p-6`}
      >
        <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          So'nggi Buyurtmalar
        </h3>
        <div className="space-y-3">
          {orders.slice(0, 3).map((order, idx) => (
            <motion.div
              key={order.id}
              whileHover={{ x: 8 }}
              className={`p-4 rounded-lg transition-all ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {order.service}
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                    {order.worker} • {order.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {order.amount} so'm
                  </p>
                  <p className={`text-sm ${
                    order.status === 'tugallandi'
                      ? isDark ? 'text-green-400' : 'text-green-600'
                      : isDark ? 'text-blue-400' : 'text-blue-600'
                  }`}>
                    {order.status === 'tugallandi' && '✓ Tugatildi'}
                    {order.status === 'bajarilmoqda' && '⚙ Bajarilmoqda'}
                    {order.status === 'yolda' && '🚗 Yo\'lda'}
                    {order.status === 'kutilyapti' && '⏳ Kutilyapti'}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default HomePage
