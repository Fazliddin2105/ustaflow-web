import React from 'react';
import { motion } from 'framer-motion';
import { Bell, ChevronDown } from 'lucide-react';

export const Navbar = ({ currentUser, title = '' }) => {
  return (
    <motion.header
      initial={{ y: -24 }}
      animate={{ y: 0 }}
      className="fixed left-0 top-0 z-30 h-16 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm"
    >
      <div className="ml-[272px] flex h-full items-center justify-between px-6">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-slate-900">{title}</h1>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50">
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-500" />
          </button>

          <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-2 py-1 shadow-sm">
            <img
              src={currentUser?.avatarUrl || 'https://i.pravatar.cc/96?img=15'}
              alt={currentUser?.name || 'User'}
              className="h-9 w-9 rounded-full border border-slate-200 object-cover"
            />
            <ChevronDown size={16} className="text-slate-500" />
          </div>
        </div>
      </div>
    </motion.header>
  );
};
