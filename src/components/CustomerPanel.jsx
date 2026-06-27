import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOrderStore } from '../store/orderStore';
import { useNotificationStore } from '../store/notificationStore';
import { formatCurrency, formatDate } from '../utils/constants';

export const CustomerPanel = () => {
  const { orders, createOrder } = useOrderStore();
  const { addNotification } = useNotificationStore();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    clientName: 'Alisher Yo\'ldashev',
    clientPhone: '+998 91 123-45-67',
    service: "Motorning ta'mirlash",
    price: 250000,
    description: '',
    paymentMethod: 'cash',
  });

  const myOrders = orders; // Real app: orders.filter(o => o.clientId === currentUserId)

  const handleCreateOrder = (e) => {
    e.preventDefault();
    const newOrder = createOrder({
      ...formData,
      clientName: formData.clientName,
      clientPhone: formData.clientPhone,
    });
    addNotification('Buyurtma yaratildi!', 'success');
    setShowCreateModal(false);
    setFormData({
      clientName: 'Alisher Yo\'ldashev',
      clientPhone: '+998 91 123-45-67',
      service: "Motorning ta'mirlash",
      price: 250000,
      description: '',
      paymentMethod: 'cash',
    });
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
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Salom, Alisher! 👋</h2>
            <p className="text-gray-400 mt-2">O'z buyurtmalaringizni kuzatib boring</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCreateModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-green text-dark-900 font-bold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50"
          >
            ➕ Yangi buyurtma
          </motion.button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-4 rounded-xl border border-neon-blue/20 text-center"
        >
          <p className="text-2xl font-bold text-neon-blue">{myOrders.length}</p>
          <p className="text-sm text-gray-400">Jami buyurtmalar</p>
        </motion.div>
        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-4 rounded-xl border border-neon-blue/20 text-center"
        >
          <p className="text-2xl font-bold text-neon-green">{myOrders.filter(o => o.status === 'active').length}</p>
          <p className="text-sm text-gray-400">Faol</p>
        </motion.div>
        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-4 rounded-xl border border-neon-blue/20 text-center"
        >
          <p className="text-2xl font-bold text-yellow-300">{myOrders.filter(o => o.paymentStatus === 'pending').length}</p>
          <p className="text-sm text-gray-400">To'lanisa kerak</p>
        </motion.div>
      </div>

      {/* My Orders */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20"
      >
        <h3 className="text-lg font-semibold mb-4">Sizning buyurtmalaringiz</h3>
        <div className="space-y-3">
          {myOrders.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Hali buyurtma yo'q</p>
          ) : (
            myOrders.map((order, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-4 glass-dark rounded-lg border border-neon-blue/10"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">{order.id}</p>
                    <p className="text-xs text-gray-400">{order.service}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      order.status === 'done'
                        ? 'bg-neon-green/20 text-neon-green'
                        : order.status === 'active'
                        ? 'bg-neon-blue/20 text-neon-blue'
                        : 'bg-yellow-500/20 text-yellow-300'
                    }`}>
                      {order.status === 'done' && 'Tugallandi'}
                      {order.status === 'active' && 'Faolda'}
                      {order.status === 'pending' && 'Kutilmoqda'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs mb-3">
                  <div>
                    <p className="text-gray-500">Usta</p>
                    <p className="font-semibold">{order.assignedTo || '—'}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Narxi</p>
                    <p className="font-semibold text-neon-green">{formatCurrency(order.price)}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">To'lov</p>
                    <p className={`font-semibold ${order.paymentStatus === 'paid' ? 'text-neon-green' : 'text-yellow-300'}`}>
                      {order.paymentStatus === 'paid' ? 'To\'landi' : 'Kutilmoqda'}
                    </p>
                  </div>
                </div>

                {order.status === 'active' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 flex items-center gap-2 text-xs"
                  >
                    <span className="inline-block w-2 h-2 bg-neon-blue rounded-full animate-pulse"></span>
                    <p className="text-neon-blue">Usta yo'lda</p>
                  </motion.div>
                )}
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      {/* Create Order Modal */}
      <CreateOrderModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleCreateOrder}
      />
    </motion.div>
  );
};

const CreateOrderModal = ({ isOpen, onClose, formData, setFormData, onSubmit }) => {
  if (!isOpen) return null;

  const services = [
    "Motorning ta'mirlash",
    "Santexnika",
    "Elektrosim",
    "Boshqa",
  ];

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
        className="glass p-6 rounded-xl border border-neon-blue/20 max-w-lg w-full mx-4"
      >
        <h2 className="text-xl font-semibold mb-4">Yangi buyurtma yaratish</h2>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-2 block">Ismingiz</label>
            <input
              type="text"
              value={formData.clientName}
              onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
              className="w-full px-4 py-2 bg-dark-800 border border-neon-blue/20 rounded-lg focus:outline-none focus:border-neon-blue text-gray-100"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 block">Telefon raqamingiz</label>
            <input
              type="tel"
              value={formData.clientPhone}
              onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
              className="w-full px-4 py-2 bg-dark-800 border border-neon-blue/20 rounded-lg focus:outline-none focus:border-neon-blue text-gray-100"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 block">Xizmat turi</label>
            <select
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full px-4 py-2 bg-dark-800 border border-neon-blue/20 rounded-lg focus:outline-none focus:border-neon-blue text-gray-100"
            >
              {services.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 block">Tavsifi</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 bg-dark-800 border border-neon-blue/20 rounded-lg focus:outline-none focus:border-neon-blue text-gray-100 resize-none"
              rows="3"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Narxi</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-dark-800 border border-neon-blue/20 rounded-lg focus:outline-none focus:border-neon-blue text-gray-100"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-2 block">To'lov usuli</label>
              <select
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                className="w-full px-4 py-2 bg-dark-800 border border-neon-blue/20 rounded-lg focus:outline-none focus:border-neon-blue text-gray-100"
              >
                <option value="cash">Naqd</option>
                <option value="card">Karta</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-green text-dark-900 font-bold rounded-lg"
            >
              Yuborish
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-600 rounded-lg hover:bg-white/5"
            >
              Bekor qilish
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};
