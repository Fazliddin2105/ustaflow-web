import React from 'react';
import { motion } from 'framer-motion';
import { useOrderStore } from '../store/orderStore';
import { formatCurrency } from '../utils/constants';

export const PaymentsPage = () => {
  const { orders } = useOrderStore();

  const paidOrders = orders.filter(o => o.paymentStatus === 'paid');
  const unpaidOrders = orders.filter(o => o.paymentStatus === 'pending');

  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.price, 0);
  const pendingAmount = unpaidOrders.reduce((sum, o) => sum + o.price, 0);

  const paymentMethods = {
    cash: orders.filter(o => o.paymentMethod === 'cash'),
    card: orders.filter(o => o.paymentMethod === 'card'),
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-6 rounded-xl border border-neon-blue/20"
        >
          <p className="text-gray-400 text-sm mb-2">Jami daromad</p>
          <p className="text-3xl font-bold text-neon-green">{formatCurrency(totalRevenue)}</p>
          <p className="text-xs text-gray-500 mt-2">{paidOrders.length} ta to'langan buyurtma</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-6 rounded-xl border border-neon-blue/20"
        >
          <p className="text-gray-400 text-sm mb-2">Kutilayotgan to'lov</p>
          <p className="text-3xl font-bold text-yellow-300">{formatCurrency(pendingAmount)}</p>
          <p className="text-xs text-gray-500 mt-2">{unpaidOrders.length} ta buyurtma</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-6 rounded-xl border border-neon-blue/20"
        >
          <p className="text-gray-400 text-sm mb-2">O'rtacha to'lov</p>
          <p className="text-3xl font-bold text-neon-blue">
            {formatCurrency(orders.length > 0 ? orders.reduce((sum, o) => sum + o.price, 0) / orders.length : 0)}
          </p>
          <p className="text-xs text-gray-500 mt-2">{orders.length} ta buyurtma</p>
        </motion.div>
      </div>

      {/* Payment Methods */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-6 rounded-xl border border-neon-blue/20"
        >
          <h3 className="text-lg font-semibold mb-4">Naqd to'lov</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Buyurtmalar</span>
              <span className="font-semibold">{paymentMethods.cash.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Jami summa</span>
              <span className="font-semibold text-neon-green">
                {formatCurrency(paymentMethods.cash.reduce((sum, o) => sum + o.price, 0))}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-6 rounded-xl border border-neon-blue/20"
        >
          <h3 className="text-lg font-semibold mb-4">Karta to'lov</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Buyurtmalar</span>
              <span className="font-semibold">{paymentMethods.card.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Jami summa</span>
              <span className="font-semibold text-neon-blue">
                {formatCurrency(paymentMethods.card.reduce((sum, o) => sum + o.price, 0))}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Unpaid Orders */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20"
      >
        <h3 className="text-lg font-semibold mb-4">To'lanmagan buyurtmalar</h3>
        <div className="space-y-2">
          {unpaidOrders.length === 0 ? (
            <p className="text-gray-400 text-center py-4">Barcha buyurtmalar to'landi!</p>
          ) : (
            unpaidOrders.map((order, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-3 glass-dark rounded-lg flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-sm">{order.id}</p>
                  <p className="text-xs text-gray-400">{order.clientName}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-neon-green">{formatCurrency(order.price)}</p>
                  <p className="text-xs text-gray-400">{order.paymentMethod === 'cash' ? 'Naqd' : 'Karta'}</p>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
