import { motion } from 'framer-motion';
import { useTaskStore } from '../store';
import MapCard from '../components/MapCard';
import { MapPin, Navigation2, Clock, Route, Flag, Hammer, CheckCircle2 } from 'lucide-react';

const navLabels = {
  not_started: 'Boshlanmagan',
  navigating: 'Navigatsiya qilinmoqda',
  arrived: 'Yetib borildi',
  working: 'Ish jarayonda',
  completed: 'Yakunlandi',
};

const statusColors = {
  not_started: 'text-slate-400 border-slate-600',
  navigating: 'text-cyan-400 border-cyan-500/40',
  arrived: 'text-emerald-400 border-emerald-500/40',
  working: 'text-amber-400 border-amber-500/40',
  completed: 'text-green-400 border-green-500/40',
};

export default function MapNavigationPage() {
  const {
    currentTask,
    navigation,
    startNavigation,
    markArrived,
    completeNavigationTask,
  } = useTaskStore();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="p-6"
    >
      <h1 className="text-3xl font-bold text-white mb-6">Xarita va Navigatsiya</h1>

      <div className="grid grid-cols-1 xl:grid-cols-[7fr_3fr] gap-6 xl:h-[calc(100vh-180px)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="h-[420px] md:h-[520px] xl:h-full"
        >
          <MapCard showActions={false} className="h-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-lg rounded-2xl p-6 border border-slate-700 xl:h-full overflow-y-auto"
        >
          <h2 className="text-xl font-bold mb-4">Navigatsiya Paneli</h2>

          {!currentTask && <p className="text-slate-400">Hozircha aktiv vazifa yo'q</p>}

          {currentTask && (
            <>
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 mb-4">
                <p className="text-xs text-slate-400">Mijoz</p>
                <p className="text-lg font-semibold text-white">{currentTask.customerName}</p>
                <p className="text-sm text-slate-400 mt-1">{currentTask.address}</p>
                <p className="text-sm text-cyan-400 mt-2">{currentTask.serviceType}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-700">
                  <p className="text-xs text-slate-400">Masofa</p>
                  <p className="text-lg font-semibold text-green-400">
                    {navigation.distanceRemaining ?? currentTask.distance} km
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-700">
                  <p className="text-xs text-slate-400">ETA</p>
                  <p className="text-lg font-semibold text-blue-400">
                    {navigation.etaRemaining ?? currentTask.eta} min
                  </p>
                </div>
              </div>

              <div className={`p-3 rounded-lg border mb-4 ${statusColors[navigation.status]}`}>
                <p className="text-xs mb-1">Hozirgi holat</p>
                <p className="font-semibold">{navLabels[navigation.status]}</p>
                {navigation.rerouted && (
                  <p className="text-xs mt-2 text-amber-300">Yo'l yangilandi: yangi marshrutga o'tildi</p>
                )}
              </div>

              <div className="space-y-2 mb-4">
                <p className="text-sm font-semibold text-slate-300">Turn-by-turn</p>
                <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-700 text-sm text-cyan-300">
                  {navigation.currentInstruction}
                </div>
                <div className="space-y-2">
                  {navigation.instructions.map((step, idx) => (
                    <div key={step} className="text-xs text-slate-400 flex items-start gap-2">
                      <span className="text-slate-500">{idx + 1}.</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={startNavigation}
                  disabled={navigation.status !== 'not_started'}
                  className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2
                    ${navigation.status === 'not_started'
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white glow-blue'
                      : 'bg-slate-700/60 text-slate-500 cursor-not-allowed'}
                  `}
                >
                  <Route size={18} /> Navigatsiyani Boshlash
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={markArrived}
                  disabled={navigation.status !== 'navigating'}
                  className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 border
                    ${navigation.status === 'navigating'
                      ? 'border-emerald-500 text-emerald-300 hover:bg-emerald-500/10'
                      : 'border-slate-700 text-slate-500 cursor-not-allowed'}
                  `}
                >
                  <Flag size={18} /> Yetib Bordim
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={completeNavigationTask}
                  disabled={navigation.status !== 'arrived' && navigation.status !== 'working'}
                  className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2
                    ${(navigation.status === 'arrived' || navigation.status === 'working')
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                      : 'bg-slate-700/60 text-slate-500 cursor-not-allowed'}
                  `}
                >
                  {navigation.status === 'arrived' ? <Hammer size={18} /> : <CheckCircle2 size={18} />} {navigation.status === 'arrived' ? 'Ishni Boshlash' : 'Vazifani Yakunlash'}
                </motion.button>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin size={14} className="text-blue-400" />
                  <span>Usta: {navigation.userPosition.lat.toFixed(4)}, {navigation.userPosition.lng.toFixed(4)}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Navigation2 size={14} className="text-red-400" />
                  <span>Manzil: {currentTask.destinationLat.toFixed(4)}, {currentTask.destinationLng.toFixed(4)}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Clock size={14} className="text-cyan-400" />
                  <span>Progress: {Math.round(navigation.progress * 100)}%</span>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
