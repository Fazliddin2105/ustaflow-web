import { motion } from 'framer-motion';
import { CheckCircle, Circle } from 'lucide-react';
import { useTaskStore } from '../store';

export default function WorkflowPanel() {
  const { workflows, payment, currentTask, startTask, setPaymentMethod, confirmPayment } =
    useTaskStore();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-lg rounded-2xl p-6 border border-slate-700 flex flex-col"
    >
      <h2 className="text-lg font-bold mb-6">Ish Jarayoni</h2>

      {/* Workflow Steps */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-6">
        {workflows.map((workflow, index) => (
          <motion.div
            key={workflow.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
            className="flex items-start gap-4 group cursor-pointer"
          >
            <div className="relative">
              {workflow.completed ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring' }}
                >
                  <CheckCircle size={24} className="text-green-400 glow-green" />
                </motion.div>
              ) : (
                <Circle size={24} className="text-slate-600 group-hover:text-blue-400 transition-colors" />
              )}
              {index < workflows.length - 1 && (
                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-gradient-to-b from-slate-600 to-transparent" />
              )}
            </div>

            <div className="flex-1 pt-1 group-hover:translate-x-1 transition-transform">
              <p className={`font-medium text-sm ${workflow.completed ? 'text-green-400' : 'text-slate-300'}`}>
                {workflow.title}
              </p>
              {workflow.time && (
                <p className="text-xs text-slate-500 mt-1">
                  {new Date(workflow.time).toLocaleTimeString('uz-UZ')}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Payment Section */}
      <div className="border-t border-slate-700 pt-4">
        <p className="text-sm font-semibold mb-4">To'lov Usuli</p>

        <div className="space-y-2 mb-4">
          {(['cash', 'card'] as const).map((method) => (
            <motion.button
              key={method}
              onClick={() => setPaymentMethod(method)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-2.5 px-3 rounded-lg text-sm font-medium transition-all border
                ${payment.method === method
                  ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                  : 'bg-slate-800/30 border-slate-700 text-slate-400 hover:border-slate-600'
                }`}
            >
              {method === 'cash' ? '💵 Naqd pul' : '💳 Karta'}
            </motion.button>
          ))}
        </div>

        <div className="bg-slate-800/50 rounded-lg p-3 mb-4 border border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Jami:</p>
          <p className="text-2xl font-bold text-cyan-400">${payment.amount}</p>
        </div>

        <motion.button
          onClick={() => confirmPayment()}
          disabled={payment.status === 'paid' || !currentTask || currentTask.status !== 'in-progress'}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm transition-all
            ${payment.status === 'paid'
              ? 'bg-green-600/50 text-green-400 cursor-not-allowed'
              : currentTask && currentTask.status === 'in-progress'
              ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white glow-blue hover:shadow-lg'
              : 'bg-slate-700/50 text-slate-500 cursor-not-allowed'
            }`}
        >
          {payment.status === 'paid' ? '✓ To\'langan' : 'To\'lovni Tasdiqlash'}
        </motion.button>
      </div>

      {/* Start Task Button */}
      {currentTask && currentTask.status === 'accepted' && (
        <motion.button
          onClick={startTask}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full mt-4 py-2.5 px-4 rounded-lg font-semibold text-sm
            bg-gradient-to-r from-yellow-500 to-orange-500 text-white glow-blue hover:shadow-lg transition-all"
        >
          🚀 Muhim: Vazifani Boshlang
        </motion.button>
      )}
    </motion.div>
  );
}
