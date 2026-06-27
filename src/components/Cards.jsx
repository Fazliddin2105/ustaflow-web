import React from 'react';
import { motion } from 'framer-motion';

export const StatCard = ({ label, value, icon, color = 'blue' }) => {
  const colorClasses = {
    blue: 'from-neon-blue to-cyan-500',
    green: 'from-neon-green to-emerald-500',
    purple: 'from-neon-purple to-pink-500',
    orange: 'from-orange-400 to-red-500',
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(15,23,42,0.08)]"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="mb-2 text-sm text-slate-500">{label}</p>
          <p className={`text-3xl font-semibold bg-gradient-to-r ${colorClasses[color]} bg-clip-text text-transparent`}>
            {value}
          </p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-2xl">
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

export const LoadingSkeleton = () => {
  return (
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="glass h-24 rounded-xl"
    />
  );
};

export const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    default: 'bg-neon-blue/20 text-neon-blue',
    success: 'bg-neon-green/20 text-neon-green',
    warning: 'bg-yellow-500/20 text-yellow-300',
    danger: 'bg-red-500/20 text-red-300',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${variants[variant]}`}>
      {children}
    </span>
  );
};
