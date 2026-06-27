import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, MapPin, Phone, Star, Clock } from 'lucide-react'
import { useThemeStore, useAppStore } from '../store'

const MyOrdersPage = () => {
  const { isDark } = useThemeStore()
  const { orders, setCurrentPage } = useAppStore()
  const [selectedOrder, setSelectedOrder] = useState(null)

  const getStatusColor = (status) => {
    switch (status) {
      case 'tugallandi':
        return 'from-green-500 to-green-600'
      case 'bajarilmoqda':
        return 'from-blue-500 to-blue-600'
      case 'yolda':
        return 'from-purple-500 to-purple-600'
      case 'kutilyapti':
        return 'from-yellow-500 to-yellow-600'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  const getStatusLabel = (status) => {
    const labels = {
      'tugallandi': { icon: '✓', text: 'Tugatildi', color: 'green' },
      'bajarilmoqda': { icon: '⚙', text: 'Bajarilmoqda', color: 'blue' },
      'yolda': { icon: '🚗', text: "Yo'lda", color: 'purple' },
      'kutilyapti': { icon: '⏳', text: 'Kutilyapti', color: 'yellow' },
    }
    return labels[status] || labels['kutilyapti']
  }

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
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Mening Buyurtmalarim
        </h1>
        <p className={isDark ? 'text-gray-400' : 'text-slate-800'}>
          {orders.length} ta buyurtma
        </p>
      </motion.div>

      {/* Orders List */}
      <motion.div
        variants={itemVariants}
        className="space-y-4"
      >
        {orders.map((order, idx) => {
          const statusInfo = getStatusLabel(order.status)
          return (
            <motion.button
              key={order.id}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedOrder(order)}
              className={`w-full text-left p-6 rounded-xl backdrop-blur-md border transition-all cursor-pointer ${
                isDark
                  ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                  : 'bg-white border-slate-300 hover:bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-2xl">🔧</p>
                    <div>
                      <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {order.service}
                      </h3>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                        ID: #{order.id.toString().padStart(4, '0')}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 mt-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock size={16} className={isDark ? 'text-gray-400' : 'text-slate-800'} />
                      <span className={isDark ? 'text-gray-400' : 'text-slate-800'}>
                        {order.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <p>{order.worker}</p>
                    </div>
                  </div>
                </div>

                <div className="text-right ml-4">
                  <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {order.amount}
                  </p>
                  <p className={`text-xs ${isDark ? 'text-slate-700' : 'text-slate-700'} mt-1`}>so'm</p>
                </div>
              </div>

              {/* Status Badge */}
              <div className="mt-4 flex items-center gap-2">
                <motion.div
                  className={`px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${getStatusColor(order.status)}`}
                >
                  {statusInfo.icon} {statusInfo.text}
                </motion.div>
              </div>
            </motion.button>
          )
        })}
      </motion.div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedOrder(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-2xl rounded-2xl backdrop-blur-md border shadow-2xl ${
                isDark
                  ? 'bg-dark-800 border-white/10'
                  : 'bg-white border-slate-300'
              } overflow-hidden`}
            >
              {/* Modal Header */}
              <div className={`p-6 border-b ${
                isDark ? 'border-white/10 bg-white/5' : 'border-slate-300 bg-gray-50'
              } flex items-center justify-between`}>
                <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Buyurtma Details
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedOrder(null)}
                  className={`p-2 rounded-lg transition-all ${
                    isDark
                      ? 'hover:bg-white/10'
                      : 'hover:bg-gray-200'
                  }`}
                >
                  <X size={24} />
                </motion.button>
              </div>

              {/* Modal Content */}
              <div className="p-8 space-y-6">
                {/* Service Info */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-6 rounded-lg ${
                    isDark
                      ? 'bg-white/5 border border-white/10'
                      : 'bg-gray-100 border border-slate-300'
                  }`}
                >
                  <p className={`text-sm font-semibold mb-2 ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                    XİZMAT
                  </p>
                  <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {selectedOrder.service}
                  </h3>
                </motion.div>

                {/* Status */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <p className={`text-sm font-semibold mb-3 ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                    HOLAT
                  </p>
                  <div className={`px-6 py-4 rounded-lg text-lg font-bold text-white bg-gradient-to-r ${getStatusColor(selectedOrder.status)}`}>
                    {getStatusLabel(selectedOrder.status).icon} {getStatusLabel(selectedOrder.status).text}
                  </div>
                </motion.div>

                {/* Worker Info */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className={`p-6 rounded-lg ${
                    isDark
                      ? 'bg-white/5 border border-white/10'
                      : 'bg-gray-100 border border-slate-300'
                  }`}
                >
                  <p className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                    XIZMATCHI
                  </p>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-3xl">
                      👨‍🔧
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {selectedOrder.worker}
                      </h4>
                      <div className="flex items-center gap-1 mt-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={18}
                            className={i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}
                          />
                        ))}
                        <span className={`ml-2 font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          4.8 (124 sharh)
                        </span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-all"
                        >
                          <Phone size={16} />
                          Qo'ng'iroq qilish
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                            isDark
                              ? 'bg-white/10 hover:bg-white/20'
                              : 'bg-gray-300 hover:bg-gray-400'
                          }`}
                        >
                          💬 Xabar
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Details Grid */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className={`p-4 rounded-lg ${
                    isDark
                      ? 'bg-white/5 border border-white/10'
                      : 'bg-gray-100 border border-slate-300'
                  }`}>
                    <p className={`text-sm font-semibold mb-1 ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                      SANA
                    </p>
                    <p className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {selectedOrder.date}
                    </p>
                  </div>
                  <div className={`p-4 rounded-lg ${
                    isDark
                      ? 'bg-white/5 border border-white/10'
                      : 'bg-gray-100 border border-slate-300'
                  }`}>
                    <p className={`text-sm font-semibold mb-1 ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                      SUMMA
                    </p>
                    <p className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {selectedOrder.amount} so'm
                    </p>
                  </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex gap-3"
                >
                  {selectedOrder.status !== 'tugallandi' && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        alert(`Buyurtma #${selectedOrder.id} bekor qilindi`)
                        setSelectedOrder(null)
                      }}
                      className="flex-1 px-4 py-3 rounded-lg border-2 border-red-500 text-red-500 font-semibold hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                    >
                      Bekor qilish
                    </motion.button>
                  )}
                  {selectedOrder.status === 'yolda' && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCurrentPage('live-tracking')}
                      className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold hover:from-blue-600 hover:to-blue-700 transition-all"
                    >
                      Live Tracking
                    </motion.button>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default MyOrdersPage
