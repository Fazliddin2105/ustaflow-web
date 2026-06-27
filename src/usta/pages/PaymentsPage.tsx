import { motion } from 'framer-motion';
import { useTaskStore } from '../store';
import { CreditCard, DollarSign, TrendingUp, Download, ArrowRight } from 'lucide-react';

const transactions = [
  { id: 1, customerName: 'Steen Karlerien', amount: 1250, date: '2024-04-06', method: 'card', status: 'completed' },
  { id: 2, customerName: 'Morio Sotian', amount: 1250, date: '2024-04-05', method: 'cash', status: 'completed' },
  { id: 3, customerName: 'Joriy Vazifa', amount: 890, date: '2024-04-04', method: 'card', status: 'completed' },
  { id: 4, customerName: 'Ali Rozi', amount: 1500, date: '2024-04-03', method: 'cash', status: 'completed' },
  { id: 5, customerName: 'Fatima Maxmudova', amount: 1250, date: '2024-04-02', method: 'card', status: 'completed' },
];

export default function PaymentsPage() {
  const { payment, setPaymentMethod, confirmPayment } = useTaskStore();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="p-6 space-y-6"
    >
      <h1 className="text-3xl font-bold text-white mb-6">To'lovlar</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm">Jami To'lovlar</h3>
            <DollarSign className="text-green-400" size={20} />
          </div>
          <p className="text-3xl font-bold text-green-400">$18,750</p>
          <p className="text-xs text-slate-500 mt-2">Bu oyda</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm">Kutuvda</h3>
            <TrendingUp className="text-yellow-400" size={20} />
          </div>
          <p className="text-3xl font-bold text-yellow-400">$2,500</p>
          <p className="text-xs text-slate-500 mt-2">Tasdiqlash kutulyapti</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm">O'rtacha</h3>
            <CreditCard className="text-blue-400" size={20} />
          </div>
          <p className="text-3xl font-bold text-blue-400">$1,250</p>
          <p className="text-xs text-slate-500 mt-2">Har bir vazifada</p>
        </motion.div>
      </div>

      {/* Current Payment */}
      {payment && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-lg rounded-2xl p-8 border border-blue-500/30 bg-blue-500/5"
        >
          <h2 className="text-2xl font-bold mb-6">Hozirgi To'lov</h2>
          
          <div className="grid grid-cols-3 gap-6 mb-8">
            {/* Amount */}
            <div>
              <p className="text-slate-400 text-sm mb-2">To'lov Summa</p>
              <p className="text-4xl font-bold text-blue-400">${payment.amount}</p>
            </div>

            {/* Status */}
            <div>
              <p className="text-slate-400 text-sm mb-2">Holati</p>
              <p className={`text-2xl font-bold ${payment.status === 'paid' ? 'text-green-400' : 'text-yellow-400'}`}>
                {payment.status === 'paid' ? '✓ To\'langan' : 'Kutuvda'}
              </p>
            </div>

            {/* Method */}
            <div>
              <p className="text-slate-400 text-sm mb-2">Usuli</p>
              <div className="flex items-center gap-2">
                {payment.method === 'cash' ? <DollarSign size={20} className="text-green-400" /> : <CreditCard size={20} className="text-blue-400" />}
                <p className="text-xl font-bold text-white">
                  {payment.method === 'cash' ? 'Naqd Pul' : 'Karta'}
                </p>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="mb-6">
            <p className="text-slate-400 text-sm mb-3">To'lov usulini tanlang</p>
            <div className="grid grid-cols-2 gap-3">
              {(['cash', 'card'] as const).map((method) => (
                <motion.button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`py-3 px-4 rounded-lg text-sm font-semibold transition-all border 
                    ${payment.method === method
                      ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                      : 'bg-slate-800/30 border-slate-700 text-slate-400 hover:border-slate-600'
                    }`}
                >
                  {method === 'cash' ? '💵 Naqd Pul' : '💳 Karta'}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Confirm Button */}
          <motion.button
            onClick={confirmPayment}
            disabled={payment.status === 'paid'}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-3 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2
              ${payment.status === 'paid'
                ? 'bg-green-600/50 text-green-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white glow-blue hover:shadow-lg'
              }`}
          >
            <ArrowRight size={20} />
            {payment.status === 'paid' ? '✓ To\'langan' : 'To\'lovni Tasdiqlash'}
          </motion.button>
        </motion.div>
      )}

      {/* Transactions History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="glass-lg rounded-2xl p-6 border border-slate-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">To'lov Tarixi</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-colors text-cyan-400"
          >
            <Download size={18} />
            Yuklab Olish
          </motion.button>
        </div>

        <div className="space-y-3 max-h-[400px] overflow-y-auto">
          {transactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * index }}
              className="p-4 rounded-lg bg-slate-800/30 border border-slate-700 hover:border-cyan-500/50 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                  {transaction.customerName.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white">{transaction.customerName}</p>
                  <p className="text-xs text-slate-500">
                    {transaction.date} • {transaction.method === 'cash' ? '💵 Naqd' : '💳 Karta'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-400 text-lg">${transaction.amount}</p>
                <p className="text-xs text-green-400">✓ {transaction.status}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
