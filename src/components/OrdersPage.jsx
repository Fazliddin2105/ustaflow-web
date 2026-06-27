import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOrderStore } from '../store/orderStore';
import { useWorkerStore } from '../store/workerStore';
import { useNotificationStore } from '../store/notificationStore';
import { formatCurrency, getStatusColor } from '../utils/constants';

export const OrdersPage = ({ userRole }) => {
  const { orders, updateOrder, assignOrder, completeOrder, selectOrder, fetchOrders } = useOrderStore();
  const { getWorkersBySpecialty } = useWorkerStore();
  const { addNotification } = useNotificationStore();
  const [filterStatus, setFilterStatus] = useState('all');

  // Backenddan (SQLite baza) real buyurtmalarni yuklash — har 8 soniyada yangilanadi
  useEffect(() => {
    fetchOrders();
    const t = setInterval(fetchOrders, 8000);
    return () => clearInterval(t);
  }, [fetchOrders]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = useMemo(() => {
    return orders.filter(
      (order) =>
        (filterStatus === 'all' || order.status === filterStatus) &&
        (searchTerm === '' ||
          order.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.id.includes(searchTerm))
    );
  }, [orders, filterStatus, searchTerm]);

  const handleAssignOrder = (orderId, workerId, workerName) => {
    assignOrder(orderId, workerId, workerName);
    setShowAssignModal(false);
    addNotification(`${workerName} ga topshirildi`, 'success');
  };

  const handleCompleteOrder = (orderId) => {
    completeOrder(orderId);
    addNotification('Buyurtma tugallandi', 'success');
  };

  const handlePayment = (orderId) => {
    updateOrder(orderId, { paymentStatus: 'paid' });
    addNotification('To\'lov olindi', 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header & Filters */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20"
      >
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex-1 w-full">
            <input
              type="text"
              placeholder="Qidirish (nomi, raqami)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-dark-800 border border-neon-blue/20 rounded-lg focus:outline-none focus:border-neon-blue text-gray-100 placeholder-gray-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {['all', 'pending', 'active', 'done'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg transition-smooth border ${
                  filterStatus === status
                    ? 'border-neon-blue bg-neon-blue/20 text-neon-blue'
                    : 'border-gray-600 text-gray-400 hover:text-gray-200'
                }`}
              >
                {status === 'all' && 'Hamma'}
                {status === 'pending' && 'Kutilmoqda'}
                {status === 'active' && 'Faol'}
                {status === 'done' && 'Tugallangan'}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Orders Grid */}
      <div className="grid gap-4">
        <AnimatePresence>
          {filteredOrders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 glass rounded-xl border border-neon-blue/20"
            >
              <p className="text-gray-400">Buyurtmalar topilmadi</p>
            </motion.div>
          ) : (
            filteredOrders.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -2 }}
                onClick={() => setSelectedOrderId(selectedOrderId === order.id ? null : order.id)}
                className="glass p-6 rounded-xl border border-neon-blue/20 cursor-pointer hover:border-neon-blue/50 transition-smooth"
              >
                <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">📦</span>
                      <div>
                        <h3 className="font-semibold">{order.id}</h3>
                        <p className="text-sm text-gray-400">{order.clientName}</p>
                      </div>
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-lg text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {order.status === 'pending' && 'Kutilmoqda'}
                    {order.status === 'active' && 'Faol'}
                    {order.status === 'done' && 'Tugallangan'}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                  <div>
                    <p className="text-gray-500">Xizmat</p>
                    <p className="font-semibold">{order.service}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Narxi</p>
                    <p className="font-semibold text-neon-green">{formatCurrency(order.price)}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Usta</p>
                    <p className="font-semibold">{order.assignedTo || '—'}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">To'lov</p>
                    <p className={`font-semibold ${order.paymentStatus === 'paid' ? 'text-neon-green' : 'text-yellow-300'}`}>
                      {order.paymentStatus === 'paid' ? 'To\'landi' : 'To\'lanmagan'}
                    </p>
                  </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {selectedOrderId === order.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-neon-blue/20 pt-4 mt-4 space-y-3"
                    >
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500 mb-1">Tavsifi</p>
                          <p>{order.description}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 mb-1">Manzil</p>
                          <p>{order.notes || '—'}</p>
                        </div>
                      </div>

                      {/* Mijoz sharhi + rasmlari (bazadan, hammaga ko'rinadi) */}
                      {(order.reyting || order.sharh || (order.rasmlar && order.rasmlar.length > 0)) && (
                        <div className="rounded-lg border border-neon-blue/20 bg-dark-800/60 p-3 mt-2">
                          <p className="text-gray-500 mb-1 text-sm">Mijoz sharhi</p>
                          {order.reyting && (
                            <p className="text-yellow-300 text-sm">{'★'.repeat(order.reyting)}{'☆'.repeat(5 - order.reyting)} ({order.reyting}/5)</p>
                          )}
                          {order.sharh && <p className="text-gray-200 text-sm mt-1">“{order.sharh}”</p>}
                          {order.rasmlar && order.rasmlar.length > 0 && (
                            <div className="flex gap-2 mt-2 flex-wrap">
                              {order.rasmlar.map((src, k) => (
                                <a key={k} href={src} target="_blank" rel="noreferrer">
                                  <img src={src} alt="" className="h-16 w-16 rounded-lg object-cover border border-neon-blue/30" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Action Buttons */}
                      {['dispatcher', 'owner'].includes(userRole) && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {order.status === 'pending' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowAssignModal(true);
                                selectOrder(order.id);
                              }}
                              className="px-4 py-2 bg-neon-blue/20 text-neon-blue rounded-lg hover:bg-neon-blue/30 transition-smooth"
                            >
                              Ustaga topshirish
                            </button>
                          )}
                          {order.status === 'active' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCompleteOrder(order.id);
                              }}
                              className="px-4 py-2 bg-neon-green/20 text-neon-green rounded-lg hover:bg-neon-green/30 transition-smooth"
                            >
                              Tugalladi deb belgilash
                            </button>
                          )}
                          {order.paymentStatus === 'pending' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePayment(order.id);
                              }}
                              className="px-4 py-2 bg-neon-purple/20 text-neon-purple rounded-lg hover:bg-neon-purple/30 transition-smooth"
                            >
                              To'lovni qabul qilish
                            </button>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Assign Modal */}
      <AssignWorkerModal
        isOpen={showAssignModal}
        onClose={() => setShowAssignModal(false)}
        orderData={orders.find(o => o.id === selectedOrderId)}
        onAssign={handleAssignOrder}
      />
    </motion.div>
  );
};

const AssignWorkerModal = ({ isOpen, onClose, orderData, onAssign }) => {
  const { getWorkersBySpecialty } = useWorkerStore();
  const workers = orderData ? getWorkersBySpecialty(orderData.service) : [];

  if (!isOpen || !orderData) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="glass p-6 rounded-xl border border-neon-blue/20 max-w-md w-full mx-4"
      >
        <h2 className="text-xl font-semibold mb-4">Ustaga topshirish</h2>
        <p className="text-gray-400 mb-4">Buyurtma: {orderData.id}</p>

        <div className="space-y-2">
          {workers.length === 0 ? (
            <p className="text-gray-400 text-center py-4">Bu xizmat uchun mavjud ustalar yo'q</p>
          ) : (
            workers.map((worker) => (
              <motion.button
                key={worker.id}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAssign(orderData.id, worker.id, worker.name)}
                className="w-full p-3 glass-dark rounded-lg hover:bg-neon-blue/20 transition-smooth text-left border border-neon-blue/10"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{worker.name}</p>
                    <p className="text-xs text-gray-400">⭐ {worker.rating} | {worker.completedJobs} ishlar</p>
                  </div>
                  <span>{worker.avatar}</span>
                </div>
              </motion.button>
            ))
          )}
        </div>

        <button
          onClick={onClose}
          className="w-full mt-4 px-4 py-2 border border-gray-600 rounded-lg hover:bg-white/5 transition-smooth"
        >
          Bekor qilish
        </button>
      </motion.div>
    </motion.div>
  );
};
