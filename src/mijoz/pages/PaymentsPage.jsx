import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, DollarSign, FileText, Download } from 'lucide-react'
import { useThemeStore, useAppStore } from '../store'

const PaymentsPage = () => {
  const { isDark } = useThemeStore()
  const { payments } = useAppStore()
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredPayments = filterStatus === 'all' 
    ? payments 
    : payments.filter(p => p.status === filterStatus)

  const totalSpent = payments.reduce((sum, p) => {
    const amount = parseInt(p.amount.replace(/,/g, ''))
    return sum + amount
  }, 0)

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
          To'lovlarim
        </h1>
        <p className={isDark ? 'text-gray-400' : 'text-slate-800'}>
          Barcha to'lov tarixi
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Total Spent */}
        <motion.div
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
                Jami Sarflandi
              </p>
              <p className={`text-3xl font-bold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {(totalSpent / 1000000).toFixed(1)}M
              </p>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-700' : 'text-slate-700'}`}>
                {payments.length} ta buyurtmadan
              </p>
            </div>
            <div className={`bg-gradient-to-br from-purple-400 to-purple-600 p-3 rounded-lg`}>
              <DollarSign size={24} className="text-white" />
            </div>
          </div>
        </motion.div>

        {/* Pending Payments */}
        <motion.div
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
                Kutilmoqda
              </p>
              <p className={`text-3xl font-bold mt-2 text-yellow-500`}>
                200,000
              </p>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-700' : 'text-slate-700'}`}>
                1 ta buyurtma
              </p>
            </div>
            <div className={`bg-gradient-to-br from-yellow-400 to-yellow-600 p-3 rounded-lg`}>
              <CreditCard size={24} className="text-white" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Filters */}
      <motion.div
        variants={itemVariants}
        className="flex gap-3"
      >
        {[
          { label: 'Barchasi', value: 'all' },
          { label: 'Tugatildi', value: 'tugatildi' },
          { label: 'Kutilmoqda', value: 'kutilmoqda' },
        ].map((filter) => (
          <motion.button
            key={filter.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setFilterStatus(filter.value)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              filterStatus === filter.value
                ? isDark
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-600 text-white'
                : isDark
                ? 'bg-white/10 text-gray-300 hover:bg-white/20'
                : 'bg-gray-200 text-slate-900 hover:bg-gray-300'
            }`}
          >
            {filter.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Payment History */}
      <motion.div
        variants={itemVariants}
        className="space-y-3"
      >
        {filteredPayments.map((payment, idx) => (
          <motion.div
            key={payment.id}
            whileHover={{ scale: 1.01, x: 8 }}
            className={`p-6 rounded-xl backdrop-blur-md border transition-all cursor-pointer ${
              isDark
                ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                : 'bg-white border-slate-300 hover:bg-white hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl ${
                  payment.method === 'Karta'
                    ? 'bg-blue-500/20'
                    : 'bg-green-500/20'
                }`}>
                  {payment.method === 'Karta' ? '💳' : '💵'}
                </div>
                <div>
                  <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {payment.method} orqali to'lov
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                    {payment.date}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {payment.amount} so'm
                </p>
                <p className={`text-xs ${
                  payment.status === 'tugatildi'
                    ? isDark ? 'text-green-400' : 'text-green-600'
                    : isDark ? 'text-yellow-400' : 'text-yellow-600'
                }`}>
                  {payment.status === 'tugatildi' && '✓ Tugatildi'}
                  {payment.status === 'kutilmoqda' && '⏳ Kutilmoqda'}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Invoice Download */}
      <motion.div
        variants={itemVariants}
        className={`p-6 rounded-xl backdrop-blur-md border ${
          isDark
            ? 'bg-white/5 border-white/10'
            : 'bg-white border-slate-300'
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Quvurga Yuboring
            </p>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
              Email orqali raqam jo'nating
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all"
          >
            <Download size={20} />
            Yuborish
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default PaymentsPage
