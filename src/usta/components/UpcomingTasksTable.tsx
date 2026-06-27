import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Zap } from 'lucide-react';
import { useTaskStore } from '../store';

export default function UpcomingTasksTable() {
  const { upcomingTasks, setCurrentTask, updateTaskStatus } = useTaskStore();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-slate-700/30 text-slate-300 border-slate-600';
      case 'accepted':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'in-progress':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'completed':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      default:
        return 'bg-slate-700/30 text-slate-300 border-slate-600';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Kutilmoqda';
      case 'accepted':
        return 'Qabul qilingan';
      case 'in-progress':
        return 'Bajarilmoqda';
      case 'completed':
        return 'Bajarilgan';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return Clock;
      case 'accepted':
        return Zap;
      case 'in-progress':
        return Zap;
      case 'completed':
        return CheckCircle2;
      default:
        return CheckCircle2;
    }
  };

  const handleStatusUpdate = (taskId: string, status: string) => {
    if (status === 'pending') updateTaskStatus(taskId, 'accepted');
    else if (status === 'accepted') updateTaskStatus(taskId, 'in-progress');
    else if (status === 'in-progress') updateTaskStatus(taskId, 'completed');
  };

  const isStatusComplete = (status: string) => status === 'completed';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-lg rounded-2xl p-6 border border-slate-700 flex flex-col"
    >
      <h2 className="text-lg font-bold mb-6">Navbatdagi Vazifalar</h2>

      <div className="overflow-x-auto flex-1">
        <div className="space-y-3">
          {upcomingTasks.map((task, index) => {
            const StatusIcon = getStatusIcon(task.status);
            const statusColor = getStatusColor(task.status);
            const isComplete = isStatusComplete(task.status);

            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="border border-slate-700/50 rounded-lg p-4 hover:bg-slate-800/30 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <motion.div
                        animate={{ scale: isComplete ? 1.1 : 1 }}
                        transition={{ type: 'spring' }}
                        className={`rounded-full p-1.5 ${statusColor} border`}
                      >
                        <StatusIcon size={16} />
                      </motion.div>
                      <div>
                        <h3 className="font-semibold text-slate-100">{task.customerName}</h3>
                        <p className="text-xs text-slate-400">{task.address}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-auto">
                      <span className={`text-xs px-2 py-1 rounded border ${statusColor}`}>
                        {getStatusLabel(task.status)}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-400">{task.price} so'm</p>
                    <p className="text-xs text-slate-400">{task.eta} min</p>
                  </div>
                </div>

                {/* Status buttons */}
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-700/30">
                  {/* Checkmark indicators */}
                  <div className="flex gap-1 flex-1">
                    {/* Yo'lda */}
                    <motion.div
                      animate={{
                        scale:
                          task.status === 'accepted' ||
                          task.status === 'in-progress' ||
                          task.status === 'completed'
                            ? 1
                            : 0.8,
                      }}
                      className={`flex-1 flex items-center justify-center rounded py-1.5 text-xs font-medium transition-all ${
                        task.status === 'accepted' ||
                        task.status === 'in-progress' ||
                        task.status === 'completed'
                          ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                          : 'bg-slate-700/20 text-slate-500'
                      }`}
                    >
                      {task.status === 'accepted' ||
                      task.status === 'in-progress' ||
                      task.status === 'completed' ? (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                          ✓ Yo'lda
                        </motion.span>
                      ) : (
                        "Yo'lda"
                      )}
                    </motion.div>

                    {/* Ishga kirishidim */}
                    <motion.div
                      animate={{
                        scale:
                          task.status === 'in-progress' || task.status === 'completed' ? 1 : 0.8,
                      }}
                      className={`flex-1 flex items-center justify-center rounded py-1.5 text-xs font-medium transition-all ${
                        task.status === 'in-progress' || task.status === 'completed'
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                          : 'bg-slate-700/20 text-slate-500'
                      }`}
                    >
                      {task.status === 'in-progress' || task.status === 'completed' ? (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                          ✓ Ishga kirishdim
                        </motion.span>
                      ) : (
                        "Ishga kirishdim"
                      )}
                    </motion.div>

                    {/* Tugaidim */}
                    <motion.div
                      animate={{ scale: task.status === 'completed' ? 1 : 0.8 }}
                      className={`flex-1 flex items-center justify-center rounded py-1.5 text-xs font-medium transition-all ${
                        task.status === 'completed'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : 'bg-slate-700/20 text-slate-500'
                      }`}
                    >
                      {task.status === 'completed' ? (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                          ✓ Tugaidim
                        </motion.span>
                      ) : (
                        "Tugaidim"
                      )}
                    </motion.div>
                  </div>

                  {/* Action button */}
                  {task.status !== 'completed' && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        handleStatusUpdate(task.id, task.status);
                        setCurrentTask(task);
                      }}
                      className="px-3 py-1.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/40 hover:bg-blue-500/30 transition-all text-xs font-medium"
                    >
                      Keyingi →
                    </motion.button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 py-2.5 px-4 rounded-lg font-semibold text-sm
          bg-slate-800/50 text-blue-400 border border-slate-700 hover:bg-slate-800 transition-all"
      >
        Barchani Ko'rish →
      </motion.button>
    </motion.div>
  );
}
