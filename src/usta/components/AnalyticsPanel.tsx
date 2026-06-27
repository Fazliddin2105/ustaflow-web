import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

const revenueData = [
  { month: 'Jan', revenue: 400, completed: 24 },
  { month: 'Feb', revenue: 580, completed: 32 },
  { month: 'Mar', revenue: 720, completed: 45 },
  { month: 'Apr', revenue: 890, completed: 53 },
  { month: 'May', revenue: 1050, completed: 61 },
  { month: 'Jun', revenue: 1200, completed: 75 },
];

export default function AnalyticsPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-lg rounded-2xl p-6 border border-slate-700 flex flex-col"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold">Faoliyat Analitikasi</h2>
        <TrendingUp size={20} className="text-green-400 animate-float" />
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={revenueData} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />
          <XAxis
            dataKey="month"
            stroke="#64748b"
            style={{ fontSize: '12px' }}
            tick={{ fill: '#64748b' }}
          />
          <YAxis stroke="#64748b" style={{ fontSize: '12px' }} tick={{ fill: '#64748b' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(30, 41, 59, 0.9)',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '8px',
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)',
            }}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            fillOpacity={1}
            fill="url(#colorRevenue)"
          />
          <Line
            type="monotone"
            dataKey="completed"
            stroke="#22c55e"
            strokeWidth={2}
            dot={false}
            fillOpacity={1}
            fill="url(#colorCompleted)"
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-slate-700">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20"
        >
          <p className="text-xs text-slate-400 mb-2">Daromad Bu Oy</p>
          <p className="text-2xl font-bold text-blue-400">$3,750</p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="p-4 rounded-lg bg-green-500/10 border border-green-500/20"
        >
          <p className="text-xs text-slate-400 mb-2">Tugatilgan Ishlar</p>
          <p className="text-2xl font-bold text-green-400">125</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
