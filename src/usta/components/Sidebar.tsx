import { motion } from 'framer-motion';
import {
  Star,
  LogOut,
  Settings,
  LayoutGrid,
  ClipboardList,
  Users,
  Wallet,
  MessageSquare,
  Map,
  Shield,
} from 'lucide-react';
import { useTaskStore } from '../store';

const navItems = [
  { icon: LayoutGrid, label: 'Asosiy Panel', id: 'asosiy' },
  { icon: ClipboardList, label: 'Buyurtmalar', id: 'vazifalar' },
  { icon: Map, label: 'Xarita va Navigatsiya', id: 'xarita' },
  { icon: Users, label: 'Hisobotlar', id: 'hisobotlar' },
  { icon: Wallet, label: 'Moliya', id: 'tolovlar' },
  { icon: MessageSquare, label: 'Sozlamalar', id: 'sozlamalar' },
];

export default function Sidebar() {
  const { activePage, setActivePage, userStats, themeMode } = useTaskStore();

  return (
    <div
      className={`app-sidebar w-64 p-6 flex flex-col overflow-y-auto border-r transition-colors duration-300
        ${themeMode === 'white'
          ? 'bg-gradient-to-b from-[#163963] to-[#1b3f71] border-[#204977] text-slate-100'
          : 'glass-lg border-slate-700'}
      `}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-white/12 flex items-center justify-center border border-white/15">
          <Shield size={24} className="text-blue-100" />
        </div>
        <div>
          <h1 className="text-xl leading-none font-bold text-white tracking-tight">
            UstaFlow
          </h1>
          <p className={`text-xs ${themeMode === 'white' ? 'text-blue-100/80' : 'text-slate-400'}`}>Ishchi Paneli</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 mb-8 flex-1">
        {navItems.map((item, index) => (
          <motion.button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`w-full text-left py-3 px-4 rounded-lg transition-all group relative overflow-hidden
              ${activePage === item.id
                ? themeMode === 'white'
                  ? 'bg-white text-[#1a3f70] shadow-sm'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 glow-blue'
                : themeMode === 'white'
                ? 'hover:bg-white/10 text-blue-100 hover:text-white'
                : 'hover:bg-slate-700/50 text-slate-300 hover:text-white'
              }`}
          >
            <div className="relative z-10 flex items-center gap-3">
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center
                  ${activePage === item.id
                    ? 'bg-slate-100 text-[#264a78]'
                    : themeMode === 'white'
                    ? 'bg-white/10 text-blue-100'
                    : 'bg-slate-700/40 text-slate-200'}
                `}
              >
                <item.icon size={19} strokeWidth={2.2} />
              </span>
              <span className={`font-semibold text-sm ${activePage === item.id ? 'text-[#264a78]' : ''}`}>{item.label}</span>
            </div>
            {activePage === item.id && (
              <motion.div
                layoutId="activeNav"
                className={`absolute left-0 top-0 bottom-0 w-1 ${themeMode === 'white' ? 'bg-[#4e7db7]' : 'bg-cyan-400'}`}
              />
            )}
          </motion.button>
        ))}
      </nav>

      {/* User Profile Card */}
      <div className={`rounded-xl p-4 border mb-4 ${themeMode === 'white' ? 'bg-white/10 border-white/20' : 'glass border-slate-700'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-sm font-bold">
            N
          </div>
          <div>
            <p className={`font-semibold text-sm ${themeMode === 'white' ? 'text-white' : ''}`}>Name</p>
            <div className="flex items-center gap-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600'}
                  />
                ))}
              </div>
              <span className={`text-xs ${themeMode === 'white' ? 'text-blue-100/90' : 'text-slate-400'}`}>4.9</span>
            </div>
          </div>
        </div>
        <div className={`space-y-2 text-xs pt-3 ${themeMode === 'white' ? 'text-blue-100/90 border-t border-white/20' : 'text-slate-400 border-t border-slate-600'}`}>
          <div className="flex justify-between">
            <span>Oylik daromad:</span>
            <span className="text-green-400 font-semibold">${userStats.monthlyEarnings}</span>
          </div>
          <div className="flex justify-between">
            <span>Tugatilgan ishlar:</span>
            <span className="text-blue-400 font-semibold">{userStats.completedJobs}</span>
          </div>
          <div className="flex justify-between">
            <span>Mijoz mamnunligi:</span>
            <span className="text-cyan-400 font-semibold">98%</span>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className={`space-y-2 pt-4 ${themeMode === 'white' ? 'border-t border-white/20' : 'border-t border-slate-700'}`}>
        <motion.button
          onClick={() => setActivePage('sozlamalar')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full flex items-center gap-2 py-2 px-3 rounded-lg transition-colors
            ${themeMode === 'white' ? 'hover:bg-white/10 text-blue-100 hover:text-white' : 'hover:bg-slate-700/50 text-slate-300 hover:text-white'}
          `}
        >
          <Settings size={18} />
          <span className="text-sm">Sozlamalar</span>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-red-600/20 transition-colors text-red-400 hover:text-red-300"
        >
          <LogOut size={18} />
          <span className="text-sm">Chiqish</span>
        </motion.button>
      </div>
    </div>
  );
}
