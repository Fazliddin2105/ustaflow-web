import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MessageSquare, AlertCircle, X } from 'lucide-react'
import { useThemeStore, useLiveTrackingStore } from '../store'
import MapComponent from '../components/MapComponent'

const LiveTrackingPage = () => {
  const { isDark } = useThemeStore()
  const { currentWorker, customerLocation, workerLocation, eta, distance, updateWorkerLocation } = useLiveTrackingStore()
  const [isMoving, setIsMoving] = useState(true)

  // Simulate worker movement every 2 seconds
  useEffect(() => {
    if (!isMoving) return

    const interval = setInterval(() => {
      const newLat = workerLocation.lat + (Math.random() - 0.5) * 0.001
      const newLng = workerLocation.lng + (Math.random() - 0.5) * 0.001
      updateWorkerLocation(newLat, newLng)
    }, 2000)

    return () => clearInterval(interval)
  }, [isMoving, workerLocation, updateWorkerLocation])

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
      className="h-[calc(100vh-120px)] flex flex-col gap-6"
    >
      {/* Map Container */}
      <motion.div
        variants={itemVariants}
        className={`flex-1 rounded-2xl backdrop-blur-md border overflow-hidden shadow-2xl ${
          isDark
            ? 'bg-white/5 border-white/10'
            : 'bg-white border-slate-300'
        }`}
      >
        <MapComponent customerLocation={customerLocation} workerLocation={workerLocation} />
      </motion.div>

      {/* Info Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {/* ETA Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className={`p-6 rounded-xl backdrop-blur-md border ${
            isDark
              ? 'bg-white/5 border-white/10'
              : 'bg-white border-slate-300'
          }`}
        >
          <p className={`text-sm font-semibold mb-2 ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
            ETA
          </p>
          <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {eta}
          </p>
          <p className={`text-xs mt-2 ${isDark ? 'text-slate-700' : 'text-slate-700'}`}>
            Taxminiy vaqt
          </p>
        </motion.div>

        {/* Distance Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className={`p-6 rounded-xl backdrop-blur-md border ${
            isDark
              ? 'bg-white/5 border-white/10'
              : 'bg-white border-slate-300'
          }`}
        >
          <p className={`text-sm font-semibold mb-2 ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
            MASOFA
          </p>
          <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {distance}
          </p>
          <p className={`text-xs mt-2 ${isDark ? 'text-slate-700' : 'text-slate-700'}`}>
            Hozirgi masofa
          </p>
        </motion.div>

        {/* Status Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className={`p-6 rounded-xl backdrop-blur-md border ${
            isDark
              ? 'bg-white/5 border-white/10'
              : 'bg-white border-slate-300'
          }`}
        >
          <p className={`text-sm font-semibold mb-2 ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
            HOLAT
          </p>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2"
          >
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <p className={`text-xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>
              Yo'lda
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Worker Card & Actions */}
      <motion.div
        variants={itemVariants}
        className={`p-6 rounded-xl backdrop-blur-md border ${
          isDark
            ? 'bg-white/5 border-white/10'
            : 'bg-white border-slate-300'
        }`}
      >
        <div className="flex items-start gap-4 mb-4">
          {/* Worker Avatar & Info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-3xl shadow-lg">
                {currentWorker.avatar}
              </div>
              <div>
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {currentWorker.name}
                </h3>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={i < Math.floor(currentWorker.rating) ? 'text-yellow-400' : 'text-gray-400'}
                    >
                      ★
                    </span>
                  ))}
                  <span className={`text-sm ml-2 ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                    {currentWorker.rating}
                  </span>
                </div>
                <p className={`text-xs mt-1 ${isDark ? 'text-slate-700' : 'text-slate-700'}`}>
                  {currentWorker.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-all"
            >
              <Phone size={18} />
              Qo'ng'iroq
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            >
              <MessageSquare size={18} />
              Xabar
            </motion.button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsMoving(!isMoving)}
            className={`px-4 py-3 rounded-lg font-semibold transition-all ${
              isMoving
                ? isDark
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-600 text-white'
                : isDark
                ? 'bg-white/10 text-gray-300'
                : 'bg-gray-300 text-slate-800'
            }`}
          >
            {isMoving ? '⏸ Simulyatsiyani to\'xtatish' : '▶ Simulyatsiyani boshlash'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`px-4 py-3 rounded-lg font-semibold transition-all border-2 ${
              isDark
                ? 'border-red-600 text-red-400 hover:bg-red-900/20'
                : 'border-red-600 text-red-600 hover:bg-red-50'
            }`}
          >
            <AlertCircle className="inline mr-2" size={18} />
            Yordam so'rash
          </motion.button>
        </div>
      </motion.div>

      {/* Notes */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className={`text-sm p-4 rounded-lg border-l-4 ${
          isDark
            ? 'bg-blue-900/20 border-l-blue-500 text-blue-200'
            : 'bg-blue-100 border-l-blue-600 text-blue-900'
        }`}
      >
        💡 <strong>Maslahat:</strong> Xizmatchi haqiqiy vaqtda yangilanmoqda. Usta sizning joyzida 8 daqiqaga yetib keladi.
      </motion.div>
    </motion.div>
  )
}

export default LiveTrackingPage
