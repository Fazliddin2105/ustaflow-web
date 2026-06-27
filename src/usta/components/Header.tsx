import { motion } from 'framer-motion';
import { Search, Bell, Settings } from 'lucide-react';
import { useTaskStore } from '../store';

export default function Header() {
  const { themeMode, toggleThemeMode } = useTaskStore();

  return (
    <div
      className={`h-20 px-8 flex items-center justify-between border-b transition-colors duration-300
        ${themeMode === 'white'
          ? 'bg-white/85 backdrop-blur border-slate-200'
          : 'glass-lg border-slate-700'}
      `}
    >
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 max-w-md"
      >
        <div className="relative group">
          <input
            type="text"
            placeholder="Qidirish..."
            className={`w-full rounded-lg pl-4 pr-10 py-2.5 text-sm transition-all
              ${themeMode === 'white'
                ? 'bg-slate-100 border border-slate-300 text-slate-800 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                : 'bg-slate-800/50 border border-slate-700 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:background-sky-900/20'}
            `}
          />
          <Search className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${themeMode === 'white' ? 'text-slate-500' : 'text-slate-500'}`} size={18} />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4 ml-8"
      >
        {/* Status Badge */}
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-sm font-medium text-green-500">Faol</span>
        </div>

        {/* Notification Icon */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`relative p-2 rounded-lg transition-colors ${themeMode === 'white' ? 'hover:bg-slate-200' : 'hover:bg-slate-700/50'}`}
        >
          <Bell size={20} className={themeMode === 'white' ? 'text-slate-700' : 'text-slate-300'} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
        </motion.button>

        {/* Settings Icon */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`p-2 rounded-lg transition-colors ${themeMode === 'white' ? 'hover:bg-slate-200' : 'hover:bg-slate-700/50'}`}
        >
          <Settings size={20} className={themeMode === 'white' ? 'text-slate-700' : 'text-slate-300'} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={toggleThemeMode}
          className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-all
            ${themeMode === 'white'
              ? 'bg-white text-slate-900 border-slate-200'
              : 'bg-gradient-to-r from-slate-900 to-blue-900 text-cyan-200 border-blue-700'}
          `}
        >
          {themeMode === 'white' ? 'White' : 'BlackBlue'}
        </motion.button>

        {/* User Avatar */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center font-semibold text-sm hover:shadow-lg hover:shadow-blue-500/50 transition-shadow"
        >
          N
        </motion.button>
      </motion.div>
    </div>
  );
}
