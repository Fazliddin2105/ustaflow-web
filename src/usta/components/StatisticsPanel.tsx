import { motion } from 'framer-motion';
import { useTaskStore } from '../store';
import { CheckCircle2, Clock, TrendingUp, Zap } from 'lucide-react';

export default function StatisticsPanel() {
  const { upcomingTasks, currentTask } = useTaskStore();

  // Barcha vazifalarni hisoblash
  const allTasks = [currentTask, ...upcomingTasks].filter((t): t is NonNullable<typeof t> => t !== null);
  const completedCount = allTasks.filter((t) => t.status === 'completed').length;
  const inProgressCount = allTasks.filter((t) => t.status === 'in-progress').length;
  const acceptedCount = allTasks.filter((t) => t.status === 'accepted').length;
  const pendingCount = allTasks.filter((t) => t.status === 'pending').length;
  const totalCount = allTasks.length;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const stats = [
    {
      label: 'Bajargan',
      value: completedCount,
      total: totalCount,
      icon: CheckCircle2,
      color: 'from-emerald-500 to-teal-600',
      textColor: 'text-emerald-600',
    },
    {
      label: 'Bajarmagan',
      value: pendingCount + acceptedCount,
      total: totalCount,
      icon: Clock,
      color: 'from-amber-500 to-orange-600',
      textColor: 'text-amber-600',
    },
    {
      label: 'Jarayonda',
      value: inProgressCount,
      total: totalCount,
      icon: Zap,
      color: 'from-cyan-500 to-blue-600',
      textColor: 'text-cyan-600',
    },
    {
      label: "O'quv darajasi",
      value: completionPercentage,
      total: 100,
      icon: TrendingUp,
      color: 'from-violet-500 to-pink-600',
      textColor: 'text-violet-600',
      unit: '%',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      <h2 className="text-2xl font-bold text-slate-900 mb-4">Ustaning statistikasi</h2>

      {/* Ana statistika kartalar */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const percentage = stat.total > 0 ? (stat.value / stat.total) * 100 : 0;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color} shadow`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className={`text-sm font-bold ${stat.textColor}`}>
                  {stat.value}/{stat.total}
                  {stat.unit}
                </span>
              </div>

              <p className="text-slate-500 text-sm mb-2">{stat.label}</p>

              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.5, ease: 'easeOut' }}
                  className={`h-full bg-gradient-to-r ${stat.color} rounded-full`}
                />
              </div>

              <span className="text-xs text-slate-400 mt-2 block">
                {Math.round(percentage)}%
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Detaliy statistika */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.3 }}
        className="bg-white border border-slate-200 rounded-xl p-4 mt-4 shadow-sm"
      >
        <h3 className="text-slate-900 font-semibold mb-3">Vazifalar bo'yicha taqsimot</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Jami vazifalar:</span>
            <span className="text-slate-900 font-semibold">{totalCount}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-emerald-600">✓ Bajargan:</span>
            <span className="text-slate-900 font-semibold">{completedCount}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-amber-600">⏳ Kutilmoqda:</span>
            <span className="text-slate-900 font-semibold">{pendingCount}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-cyan-600">→ Qabul qilingan:</span>
            <span className="text-slate-900 font-semibold">{acceptedCount}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-blue-600">⚡ Jarayonda:</span>
            <span className="text-slate-900 font-semibold">{inProgressCount}</span>
          </div>
        </div>
      </motion.div>

      {/* Bajarilish darajasi */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.3 }}
        className="bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 rounded-xl p-4"
      >
        <p className="text-slate-600 text-xs mb-2">Sizning bajarilish darajangiz:</p>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-slate-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ delay: 0.6, duration: 0.7, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
              />
            </div>
          </div>
          <span className="text-slate-900 font-bold text-lg min-w-fit">{completionPercentage}%</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
