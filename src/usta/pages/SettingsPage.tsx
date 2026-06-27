import { motion } from 'framer-motion';
import { Bell, Lock, User, Smartphone, Globe, Eye, LogOut, ChevronRight, type LucideIcon } from 'lucide-react';
import { useState } from 'react';

interface SettingItemProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  value?: boolean;
  onToggle?: (checked: boolean) => void;
}

export default function SettingsPage() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [privateModeEnabled, setPrivateModeEnabled] = useState(true);
  const [gpsEnabled, setGpsEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);

  const SettingItem = ({ icon: Icon, title, description, value, onToggle }: SettingItemProps) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-lg bg-slate-800/30 border border-slate-700 hover:border-cyan-500/50 transition-colors flex items-center justify-between"
    >
      <div className="flex items-center gap-4 flex-1">
        {Icon && (
          <div className="w-10 h-10 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
            <Icon size={20} className="text-blue-400" />
          </div>
        )}
        <div>
          <p className="font-semibold text-white">{title}</p>
          <p className="text-xs text-slate-400">{description}</p>
        </div>
      </div>
      {onToggle && (
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => onToggle(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-500/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
        </label>
      )}
      {!onToggle && (
        <ChevronRight size={20} className="text-slate-500" />
      )}
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="p-6 space-y-6"
    >
      <h1 className="text-3xl font-bold text-white mb-6">Sozlamalar</h1>

      {/* Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-lg rounded-2xl p-8 border border-slate-700 bg-gradient-to-br from-slate-800/50 to-slate-900/50"
      >
        <h2 className="text-xl font-bold mb-6">Profil</h2>
        
        <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-700">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-3xl font-bold">
            N
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white mb-2">Name</h3>
            <p className="text-slate-400 mb-4">Ishchi ID: UST-12345678</p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400 hover:bg-blue-600/30 transition-colors"
            >
              Profilni O'zgartirish
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
            <p className="text-slate-400 text-sm mb-2">Telefon Raqami</p>
            <p className="font-semibold text-white">+998 (91) 123-45-67</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
            <p className="text-slate-400 text-sm mb-2">Email</p>
            <p className="font-semibold text-white">name@example.com</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
            <p className="text-slate-400 text-sm mb-2">Ro'yxatdan O'tgan</p>
            <p className="font-semibold text-white">2023-06-15</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
            <p className="text-slate-400 text-sm mb-2">Shahar</p>
            <p className="font-semibold text-white">Tashkent</p>
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-lg rounded-2xl p-6 border border-slate-700"
      >
        <h2 className="text-xl font-bold mb-6">Bildirishnomalar</h2>
        <div className="space-y-3">
          <SettingItem
            icon={Bell}
            title="Bildirishnomalarni Yoqish"
            description="Yangi vazifalar va o'zgarishlar haqida xabar olish"
            value={notificationsEnabled}
            onToggle={setNotificationsEnabled}
          />
          <SettingItem
            icon={Smartphone}
            title="Push Bildirishnomalar"
            description="Telefoniga xabar yuborish"
            value={soundEnabled}
            onToggle={setSoundEnabled}
          />
          <SettingItem
            icon={Globe}
            title="Email Bildirishnoma"
            description="Emailga xabar yuborish"
            value={emailEnabled}
            onToggle={setEmailEnabled}
          />
        </div>
      </motion.div>

      {/* Privacy & Security */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-lg rounded-2xl p-6 border border-slate-700"
      >
        <h2 className="text-xl font-bold mb-6">Xavfsizlik va Maxfiylik</h2>
        <div className="space-y-3">
          <SettingItem
            icon={Lock}
            title="Parolni O'zgartirish"
            description="Hisob parolini chuqur o'zgartirish"
          />
          <SettingItem
            icon={Eye}
            title="Faoliyat Tarixi"
            description="Siz kirgan joylar va shunga o'xshashshi"
          />
          <SettingItem
            icon={User}
            title="Mavhum Rejim"
            description="Reyting va profilni yashirish"
            value={privateModeEnabled}
            onToggle={setPrivateModeEnabled}
          />
        </div>
      </motion.div>

      {/* Location & GPS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-lg rounded-2xl p-6 border border-slate-700"
      >
        <h2 className="text-xl font-bold mb-6">Lokatsiya va GPS</h2>
        <div className="space-y-3">
          <SettingItem
            icon={Smartphone}
            title="GPS Tracking"
            description="Hozirgi joylashuvni real vaqtda ko'rish"
            value={gpsEnabled}
            onToggle={setGpsEnabled}
          />
          <SettingItem
            icon={Globe}
            title="Offlayn Kartalar"
            description="Kartalarni offline rejimda savollash"
          />
        </div>
      </motion.div>

      {/* About & Help */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-lg rounded-2xl p-6 border border-slate-700"
      >
        <h2 className="text-xl font-bold mb-6">Haqida va Yordam</h2>
        <div className="space-y-3 mb-6">
          <SettingItem title="Versiya" description="v1.0.0 (Bu eng yangi versiya)" />
          <SettingItem title="Foydalanish Shartlari" description="Foydalanish shartlarini o'qish" />
          <SettingItem title="Maxfiylik Siyosati" description="Ma'lumotlar bilan ishlash qoidalari" />
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="glass-lg rounded-2xl p-6 border border-red-500/30 bg-red-500/5"
      >
        <h2 className="text-xl font-bold mb-6 text-red-400">Xavfi Soha</h2>
        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full p-4 rounded-lg bg-red-600/20 border border-red-500/30 hover:bg-red-600/30 transition-colors text-red-400 font-semibold flex items-center justify-center gap-2"
          >
            <LogOut size={20} />
            Chiqish
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full p-4 rounded-lg bg-red-600/10 border border-red-500/30 hover:bg-red-600/20 transition-colors text-red-500 font-semibold"
          >
            Hisobni O'chirish
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
