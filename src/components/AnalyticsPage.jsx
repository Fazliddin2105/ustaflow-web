import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useOrderStore } from '../store/orderStore';
import { formatCurrency } from '../utils/constants';

export const AnalyticsPage = () => {
  const { orders } = useOrderStore();

  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const completedOrders = orders.filter(o => o.status === 'done').length;
    const completionRate = totalOrders > 0 ? ((completedOrders / totalOrders) * 100).toFixed(1) : 0;
    const totalRevenue = orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.price, 0);
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    const serviceStats = {};
    orders.forEach(order => {
      if (!serviceStats[order.service]) {
        serviceStats[order.service] = { count: 0, total: 0 };
      }
      serviceStats[order.service].count++;
      serviceStats[order.service].total += order.price;
    });

    return {
      totalOrders,
      completedOrders,
      completionRate,
      totalRevenue,
      avgOrderValue,
      serviceStats: Object.entries(serviceStats).map(([name, data]) => ({
        name,
        count: data.count,
        total: data.total,
      })),
    };
  }, [orders]);

  const dailyStats = [
    { date: '10-Jan', orders: 5, revenue: 1200000, completed: 4 },
    { date: '11-Jan', orders: 8, revenue: 1900000, completed: 7 },
    { date: '12-Jan', orders: 6, revenue: 1200000, completed: 5 },
    { date: '13-Jan', orders: 9, revenue: 2200000, completed: 8 },
    { date: '14-Jan', orders: 7, revenue: 2800000, completed: 7 },
    { date: '15-Jan', orders: 10, revenue: 3200000, completed: 6 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Main Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-6 rounded-xl border border-neon-blue/20"
        >
          <p className="text-gray-400 text-sm mb-2">Jami buyurtmalar</p>
          <p className="text-3xl font-bold text-neon-blue">{stats.totalOrders}</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-6 rounded-xl border border-neon-blue/20"
        >
          <p className="text-gray-400 text-sm mb-2">Tugallangan</p>
          <p className="text-3xl font-bold text-neon-green">{stats.completedOrders}</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-6 rounded-xl border border-neon-blue/20"
        >
          <p className="text-gray-400 text-sm mb-2">Bajarilish foiz</p>
          <p className="text-3xl font-bold text-neon-purple">{stats.completionRate}%</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="glass p-6 rounded-xl border border-neon-blue/20"
        >
          <p className="text-gray-400 text-sm mb-2">O'rtacha summa</p>
          <p className="text-3xl font-bold text-orange-400 text-sm">{formatCurrency(stats.avgOrderValue)}</p>
        </motion.div>
      </div>

      {/* Service Stats */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20"
      >
        <h3 className="text-lg font-semibold mb-4">Xizmatlar bo'yicha tahlil</h3>
        <div className="space-y-3">
          {stats.serviceStats.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-4 glass-dark rounded-lg"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">{service.name}</span>
                <span className="text-sm text-gray-400">{service.count} ta buyurtma</span>
              </div>
              <div className="w-full bg-dark-700 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(service.count / stats.totalOrders) * 100}%` }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  className="h-full bg-gradient-to-r from-neon-blue to-neon-green rounded-full"
                />
              </div>
              <p className="text-xs text-neon-green mt-2">{formatCurrency(service.total)}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Daily Chart */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20"
      >
        <h3 className="text-lg font-semibold mb-6">Kunlik statistika</h3>
        <div className="space-y-4">
          {dailyStats.map((day, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="p-3 glass-dark rounded-lg"
            >
              <div className="flex justify-between mb-2">
                <p className="font-semibold text-sm">{day.date}</p>
                <div className="flex gap-4 text-xs">
                  <span className="text-gray-400">Buyurtmalar: {day.orders}</span>
                  <span className="text-neon-green">Tugallandi: {day.completed}</span>
                </div>
              </div>
              <div className="flex gap-1 h-8">
                <div className="flex-1 bg-neon-blue/30 rounded" style={{height: `${(day.orders/10)*100}%`}} />
              </div>
              <p className="text-xs text-neon-green mt-2">{formatCurrency(day.revenue)}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
