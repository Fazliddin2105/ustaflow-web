import React from 'react';
import { motion } from 'framer-motion';

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass p-6 rounded-xl border border-neon-blue/20 max-w-md w-full mx-4"
      >
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        {children}
      </motion.div>
    </motion.div>
  );
};

export const Button = ({ children, variant = 'primary', size = 'md', ...props }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-neon-blue to-neon-green text-dark-900 hover:shadow-lg hover:shadow-neon-blue/50',
    secondary: 'border border-neon-blue/30 text-neon-blue hover:bg-neon-blue/10',
    ghost: 'text-gray-400 hover:text-gray-200',
    danger: 'bg-red-500/20 text-red-300 hover:bg-red-500/30',
    success: 'bg-neon-green/20 text-neon-green hover:bg-neon-green/30',
  };

  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`rounded-lg font-semibold transition-smooth ${variants[variant]} ${sizes[size]}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export const Input = ({ placeholder, ...props }) => {
  return (
    <input
      placeholder={placeholder}
      className="w-full px-4 py-2 bg-dark-800 border border-neon-blue/20 rounded-lg focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-gray-100 placeholder-gray-500 transition-smooth"
      {...props}
    />
  );
};

export const Table = ({ columns, data, onRowClick }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-neon-blue/20">
            {columns.map((col) => (
              <th key={col.key} className="text-left px-4 py-3 font-semibold text-gray-400 text-sm">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <motion.tr
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onRowClick?.(row)}
              className="border-b border-neon-blue/10 hover:bg-neon-blue/5 transition-smooth cursor-pointer"
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-sm">
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const Divider = () => <div className="border-t border-neon-blue/20 my-4" />;

export const TextArea = ({ placeholder, ...props }) => {
  return (
    <textarea
      placeholder={placeholder}
      className="w-full px-4 py-2 bg-dark-800 border border-neon-blue/20 rounded-lg focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-gray-100 placeholder-gray-500 transition-smooth resize-none"
      rows="4"
      {...props}
    />
  );
};

export const Select = ({ options, ...props }) => {
  return (
    <select
      className="w-full px-4 py-2 bg-dark-800 border border-neon-blue/20 rounded-lg focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-gray-100 transition-smooth"
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};
