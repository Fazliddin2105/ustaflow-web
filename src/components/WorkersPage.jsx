import React from 'react';
import { motion } from 'framer-motion';
import { useWorkerStore } from '../store/workerStore';
import { useOrderStore } from '../store/orderStore';

export const WorkersPage = () => {
  const { workers, updateWorkerStatus } = useWorkerStore();
  const { orders } = useOrderStore();

  const getWorkerOrders = (workerId) => {
    return orders.filter(o => o.workerId === workerId);
  };

  const handleStatusChange = (workerId, newStatus) => {
    updateWorkerStatus(workerId, newStatus);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20"
      >
        <h2 className="text-2xl font-bold">Ustalar</h2>
        <p className="text-gray-400 mt-2">{workers.length} ta usta, {workers.filter(w => w.status === 'active').length} faol</p>
      </motion.div>

      {/* Workers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {workers.map((worker, i) => {
          const workerOrders = getWorkerOrders(worker.id);
          const activeOrders = workerOrders.filter(o => o.status === 'active').length;

          return (
            <motion.div
              key={worker.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-xl border border-neon-blue/20 hover:border-neon-blue/50 transition-smooth"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{worker.avatar}</span>
                  <div>
                    <h3 className="font-semibold">{worker.name}</h3>
                    <p className="text-xs text-gray-400">{worker.specialty}</p>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  worker.status === 'active'
                    ? 'bg-neon-green/20 text-neon-green'
                    : worker.status === 'on_job'
                    ? 'bg-neon-blue/20 text-neon-blue'
                    : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {worker.status === 'active' && 'Faol'}
                  {worker.status === 'on_job' && 'Ishda'}
                  {worker.status === 'inactive' && 'Nofaol'}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Reyting</span>
                  <span className="text-neon-green">⭐ {worker.rating}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Tugallangan ishlar</span>
                  <span className="font-semibold">{worker.completedJobs}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Faol buyurtmalar</span>
                  <span className="font-semibold text-neon-blue">{activeOrders}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Telefon</span>
                  <span className="font-mono text-xs">{worker.phone}</span>
                </div>
              </div>

              <div className="border-t border-neon-blue/20 pt-4">
                <p className="text-xs text-gray-500 mb-3">Holat</p>
                <div className="flex gap-2">
                  {['active', 'on_job', 'inactive'].map((status) => (
                    <motion.button
                      key={status}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleStatusChange(worker.id, status)}
                      className={`flex-1 px-2 py-2 rounded-lg text-xs font-semibold transition-smooth border ${
                        worker.status === status
                          ? 'bg-neon-blue/20 border-neon-blue text-neon-blue'
                          : 'border-gray-600 text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      {status === 'active' && 'Faol'}
                      {status === 'on_job' && 'Ishda'}
                      {status === 'inactive' && 'Nofaol'}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
