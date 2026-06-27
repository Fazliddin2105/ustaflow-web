import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotificationStore } from '../store/notificationStore';
import { X } from 'lucide-react';

export const Notifications = () => {
  const { notifications, removeNotification } = useNotificationStore();

  return (
    <div className="fixed top-20 right-4 z-40 space-y-2 max-w-md">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 400, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className={`glass p-4 rounded-lg border backdrop-blur-lg flex items-center justify-between ${
              notification.type === 'success'
                ? 'border-neon-green/50 bg-neon-green/10'
                : notification.type === 'error'
                ? 'border-red-500/50 bg-red-500/10'
                : 'border-neon-blue/50 bg-neon-blue/10'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">
                {notification.type === 'success' && '✓'}
                {notification.type === 'error' && '✕'}
                {notification.type === 'info' && 'ℹ'}
              </span>
              <span className={
                notification.type === 'success'
                  ? 'text-neon-green'
                  : notification.type === 'error'
                  ? 'text-red-300'
                  : 'text-neon-blue'
              }>
                {notification.message}
              </span>
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="hover:opacity-70 transition-smooth"
            >
              <X size={18} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
