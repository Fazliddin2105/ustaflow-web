import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  ClipboardList,
  Wrench,
  Users,
  Wallet,
  MessageSquare,
  Settings2,
} from 'lucide-react';

const iconMap = {
  dashboard: LayoutDashboard,
  orders: ClipboardList,
  workers: Wrench,
  customers: Users,
  finance: Wallet,
  messages: MessageSquare,
  settings: Settings2,
};

export const Sidebar = ({ active, onNavigate, items = [] }) => {
  const navItems = items.length
    ? items
    : [
        { id: 'dashboard', label: 'Asosiy Panel' },
        { id: 'orders', label: 'Buyurtmalar' },
        { id: 'workers', label: 'Ustalar' },
        { id: 'customers', label: 'Mijozlar' },
        { id: 'finance', label: 'Moliya' },
        { id: 'messages', label: 'Xabar Berish' },
        { id: 'settings', label: 'Sozlamalar' },
      ];

  return (
    <motion.aside
      initial={{ x: -24 }}
      animate={{ x: 0 }}
      className="fixed left-0 top-0 z-40 h-screen w-[272px] bg-[#1e3a5f] text-white shadow-[8px_0_30px_rgba(15,23,42,0.12)]"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-20 items-center gap-3 px-6 border-b border-white/10">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-2xl">
            🛠️
          </div>
          <div>
            <p className="text-xl font-semibold tracking-tight">UstaFlow</p>
            <p className="text-xs text-blue-100/70">Service Management</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-5">
          {navItems.map((item) => {
            const Icon = iconMap[item.id] || LayoutDashboard;
            const isActive = active === item.id;

            return (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-white text-[#1e3a5f] shadow-sm'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${isActive ? 'bg-[#1e3a5f]/10' : 'bg-white/10'}`}>
                  <Icon size={18} />
                </span>
                <span>{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>
    </motion.aside>
  );
};
