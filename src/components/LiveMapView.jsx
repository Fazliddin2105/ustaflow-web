import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useOrderStore } from '../store/orderStore';
import { useWorkerStore } from '../store/workerStore';

export const LiveMapView = () => {
  const { orders } = useOrderStore();
  const { workers } = useWorkerStore();
  const [selectedWorker, setSelectedWorker] = useState(null);

  const activeOrders = orders.filter(o => o.status === 'active');
  const activeWorkers = workers.filter(w => w.status !== 'inactive');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Map Container */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20 min-h-96"
      >
        <h3 className="text-lg font-semibold mb-4">Jonli xarita</h3>
        
        {/* Simplified Map */}
        <div className="relative w-full h-96 bg-dark-800 rounded-lg border border-neon-blue/20 overflow-hidden">
          {/* Map Grid Background */}
          <svg className="absolute inset-0 w-full h-full opacity-10">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Mini Map Info */}
          <div className="absolute top-4 left-4 glass p-3 rounded-lg border border-neon-blue/20 text-xs">
            <p className="font-semibold text-neon-blue">{activeWorkers.length} ta usta faol</p>
            <p className="text-gray-400">{activeOrders.length} ta buyurtma</p>
          </div>

          {/* Legend */}
          <div className="absolute top-4 right-4 glass p-3 rounded-lg border border-neon-blue/20 text-xs space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-neon-green rounded-full"></span>
              <span>Usta</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-neon-blue rounded-full"></span>
              <span>Buyurtma</span>
            </div>
          </div>

          {/* Animated Workers */}
          {activeWorkers.map((worker) => (
            <motion.div
              key={worker.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: Math.random() * 0.3 }}
              whileHover={{ scale: 1.3 }}
              onClick={() => setSelectedWorker(worker)}
              className="absolute group cursor-pointer"
              style={{
                left: `${(worker.longitude - 69.2) * 1000}px`,
                top: `${(worker.latitude - 41.28) * 1000}px`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-neon-green/30 rounded-full"
                style={{ width: '30px', height: '30px', marginLeft: '-15px', marginTop: '-15px' }}
              />
              <div className="w-6 h-6 bg-neon-green rounded-full border-2 border-neon-green flex items-center justify-center text-white text-xs">
                {worker.avatar[0]}
              </div>
              <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-dark-900 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-smooth">
                {worker.name}
              </div>
            </motion.div>
          ))}

          {/* Orders on Map */}
          {activeOrders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: Math.random() * 0.3 }}
              className="absolute group cursor-pointer"
              style={{
                left: `${(order.location.lng - 69.2) * 1000}px`,
                top: `${(order.location.lat - 41.28) * 1000}px`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-neon-blue/20 rounded-full"
                style={{ width: '25px', height: '25px', marginLeft: '-12.5px', marginTop: '-12.5px' }}
              />
              <div className="w-5 h-5 bg-neon-blue border-2 border-neon-blue rounded-full"></div>
              <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-dark-900 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-smooth">
                {order.id}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Active Workers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-6 rounded-xl border border-neon-blue/20"
        >
          <h3 className="text-lg font-semibold mb-4">Faol ustalar ({activeWorkers.length})</h3>
          <div className="space-y-2">
            {activeWorkers.map((worker) => (
              <motion.button
                key={worker.id}
                whileHover={{ x: 5 }}
                onClick={() => setSelectedWorker(worker)}
                className={`w-full text-left p-3 glass-dark rounded-lg hover:bg-neon-blue/20 transition-smooth border ${
                  selectedWorker?.id === worker.id ? 'border-neon-blue' : 'border-neon-blue/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">{worker.name}</p>
                    <p className="text-xs text-gray-400">{worker.specialty}</p>
                  </div>
                  <span className="text-xl">{worker.avatar}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Selected Worker Details */}
        {selectedWorker && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-xl border border-neon-blue/20"
          >
            <h3 className="text-lg font-semibold mb-4">Usta ma'lumoti</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-500">Nomi</p>
                <p className="font-semibold">{selectedWorker.name}</p>
              </div>
              <div>
                <p className="text-gray-500">Ixtisosligi</p>
                <p className="font-semibold">{selectedWorker.specialty}</p>
              </div>
              <div>
                <p className="text-gray-500">Reyting</p>
                <p className="font-semibold text-neon-green">⭐ {selectedWorker.rating}</p>
              </div>
              <div>
                <p className="text-gray-500">Bajarilgan ishlar</p>
                <p className="font-semibold">{selectedWorker.completedJobs}</p>
              </div>
              <div>
                <p className="text-gray-500">Holati</p>
                <p className={`font-semibold ${
                  selectedWorker.status === 'active'
                    ? 'text-neon-green'
                    : selectedWorker.status === 'on_job'
                    ? 'text-neon-blue'
                    : 'text-gray-400'
                }`}>
                  {selectedWorker.status === 'active' && 'Faol'}
                  {selectedWorker.status === 'on_job' && 'Ishda'}
                  {selectedWorker.status === 'inactive' && 'Nofaol'}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Active Orders List */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20"
      >
        <h3 className="text-lg font-semibold mb-4">Faol buyurtmalar ({activeOrders.length})</h3>
        <div className="space-y-2">
          {activeOrders.length === 0 ? (
            <p className="text-gray-400 text-center py-4">Faol buyurtma yo'q</p>
          ) : (
            activeOrders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 glass-dark rounded-lg border border-neon-blue/10"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm">{order.id}</p>
                    <p className="text-xs text-gray-400">{order.clientName}</p>
                  </div>
                  <div className="text-right text-xs">
                    <p className="font-semibold">{order.assignedTo}</p>
                    <p className="text-gray-400">{order.service}</p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
