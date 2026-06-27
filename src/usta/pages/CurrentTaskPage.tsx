import { motion } from 'framer-motion';
import { useTaskStore } from '../store';
import MapCard from '../components/MapCard';
import WorkflowPanel from '../components/WorkflowPanel';
import { CheckCircle, Clock } from 'lucide-react';

export default function CurrentTaskPage() {
  const { currentTask, upcomingTasks, workflows } = useTaskStore();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="p-6 space-y-6"
    >
      <h1 className="text-3xl font-bold text-white mb-6">Mening Vazifalarim</h1>

      <div className="grid grid-cols-[1fr_380px] gap-6 h-[500px]">
        <MapCard />
        <WorkflowPanel />
      </div>

      {/* Workflow Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-lg rounded-2xl p-6 border border-slate-700"
      >
        <h2 className="text-xl font-bold mb-6">Jarayoni Tafsiloti</h2>
        
        <div className="space-y-4">
          {workflows.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="flex items-center gap-4 p-4 rounded-lg bg-slate-800/30 border border-slate-700"
            >
              <div className="flex-shrink-0">
                {step.completed ? (
                  <CheckCircle size={24} className="text-green-400" />
                ) : (
                  <Clock size={24} className="text-slate-500" />
                )}
              </div>
              <div className="flex-1">
                <p className={`font-semibold ${step.completed ? 'text-green-400' : 'text-slate-300'}`}>
                  {step.title}
                </p>
                {step.time && (
                  <p className="text-xs text-slate-500 mt-1">
                    {new Date(step.time).toLocaleTimeString('uz-UZ')}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Current Task Info */}
      {currentTask && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <h2 className="text-xl font-bold mb-4">Joriy Vazifa</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700">
              <p className="text-slate-400 text-sm mb-1">Mijoz Nomi</p>
              <p className="font-semibold text-lg text-white">{currentTask.customerName}</p>
            </div>
            <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700">
              <p className="text-slate-400 text-sm mb-1">Xizmat Turi</p>
              <p className="font-semibold text-lg text-cyan-400">{currentTask.serviceType}</p>
            </div>
            <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700">
              <p className="text-slate-400 text-sm mb-1">Manzil</p>
              <p className="font-semibold text-white">{currentTask.address}</p>
            </div>
            <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700">
              <p className="text-slate-400 text-sm mb-1">Narx</p>
              <p className="font-semibold text-lg text-green-400">${currentTask.price}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Upcoming Tasks */}
      {upcomingTasks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700"
        >
          <h2 className="text-xl font-bold mb-4">Keyingi Vazifalar</h2>
          <div className="space-y-3">
            {upcomingTasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="p-4 rounded-lg bg-slate-800/30 border border-slate-700 hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-white">{task.customerName}</p>
                    <p className="text-sm text-slate-400">{task.address}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-400">${task.price}</p>
                    <p className="text-xs text-slate-500">{task.eta} min</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
