import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Award, Clock, CheckCircle } from 'lucide-react';

const revenueData = [
  { month: 'Jan', revenue: 400, tasks: 24 },
  { month: 'Feb', revenue: 580, tasks: 32 },
  { month: 'Mar', revenue: 720, tasks: 45 },
  { month: 'Apr', revenue: 890, tasks: 53 },
  { month: 'May', revenue: 1050, tasks: 61 },
  { month: 'Jun', revenue: 1200, tasks: 75 },
];

const statusData = [
  { name: 'Tugatilgan', value: 75, color: '#22c55e' },
  { name: 'Jarayonda', value: 15, color: '#f59e0b' },
  { name: 'Kutuvda', value: 10, color: '#6b7280' },
];

const dailyStats = [
  { day: 'Dush', completed: 8, pending: 2 },
  { day: 'Sesh', completed: 6, pending: 3 },
  { day: 'Chor', completed: 9, pending: 1 },
  { day: 'Pay', completed: 7, pending: 2 },
  { day: 'Jum', completed: 10, pending: 1 },
  { day: 'Shan', completed: 5, pending: 4 },
  { day: 'Yak', completed: 4, pending: 3 },
];

export default function ReportsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="p-6 space-y-6"
    >
      <h1 className="text-3xl font-bold text-white mb-6">Hisobotlar</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm">Bu Oy Daromad</h3>
            <TrendingUp className="text-green-400" size={20} />
          </div>
          <p className="text-3xl font-bold text-green-400">$3,750</p>
          <p className="text-xs text-slate-500 mt-2">+12% o'tgan oydan</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm">Tugatilgan Ishlar</h3>
            <CheckCircle className="text-blue-400" size={20} />
          </div>
          <p className="text-3xl font-bold text-blue-400">125</p>
          <p className="text-xs text-slate-500 mt-2">+8 bu haftada</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm">O'rtacha Reyting</h3>
            <Award className="text-yellow-400" size={20} />
          </div>
          <p className="text-3xl font-bold text-yellow-400">4.9 ⭐</p>
          <p className="text-xs text-slate-500 mt-2">145 ta reytingdan</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm">O'rtacha Vaqt</h3>
            <Clock className="text-cyan-400" size={20} />
          </div>
          <p className="text-3xl font-bold text-cyan-400">18 min</p>
          <p className="text-xs text-slate-500 mt-2">Har bir vazifada</p>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <h3 className="text-lg font-bold mb-4">Oylik Daromad</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: '1px solid rgba(148, 163, 184, 0.2)', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={2} dot={false} fill="url(#colorRevenue)" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Tasks Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <h3 className="text-lg font-bold mb-4">Vazifa Holati</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Daily Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-lg rounded-2xl p-6 border border-slate-700"
      >
        <h3 className="text-lg font-bold mb-4">Kunlik Faoliyat</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={dailyStats} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />
            <XAxis dataKey="day" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: '1px solid rgba(148, 163, 184, 0.2)', borderRadius: '8px' }} />
            <Bar dataKey="completed" stackId="a" fill="#22c55e" />
            <Bar dataKey="pending" stackId="a" fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
}
