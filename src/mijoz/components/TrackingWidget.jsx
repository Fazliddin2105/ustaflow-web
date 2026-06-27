import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, Camera, ChevronUp, Clock3, MessageSquare, Phone } from 'lucide-react'
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useThemeStore } from '../store'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const customerIcon = L.divIcon({
  html: `<div style="width:52px;height:52px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#5aa4ff,#235fe0);box-shadow:0 0 28px rgba(59,130,246,.9),0 0 60px rgba(59,130,246,.45),inset 0 0 10px rgba(255,255,255,.3);color:#fff;font-size:24px;">📍</div>`,
  iconSize: [52, 52],
  className: 'custom-icon'
})

const workerIcon = L.divIcon({
  html: `<div style="width:52px;height:52px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#b36bff,#7c3aed);box-shadow:0 0 28px rgba(168,85,247,.9),0 0 60px rgba(168,85,247,.35),inset 0 0 14px rgba(255,255,255,.18);color:#fff;font-size:24px;animation:pulse-glow 2s infinite;">🚗</div>`,
  iconSize: [52, 52],
  className: 'custom-icon'
})

const MapUpdater = ({ customerLoc, workerLoc }) => {
  const map = useMap()

  useEffect(() => {
    const centerLat = (customerLoc.lat + workerLoc.lat) / 2
    const centerLng = (customerLoc.lng + workerLoc.lng) / 2
    map.setView([centerLat, centerLng], 15, { animate: true, duration: 0.5 })
  }, [customerLoc, workerLoc, map])

  return null
}

const MapSizeFix = () => {
  const map = useMap()

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      map.invalidateSize(true)
    })

    const timeout = window.setTimeout(() => {
      map.invalidateSize(true)
    }, 250)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timeout)
    }
  }, [map])

  return null
}

const TrackingWidget = () => {
  const { isDark } = useThemeStore()
  const [customerLoc] = useState({ lat: 41.2995, lng: 69.2401 })
  const [workerLoc, setWorkerLoc] = useState({ lat: 41.2976, lng: 69.2382 })
  const [paymentMethod, setPaymentMethod] = useState('card')

  useEffect(() => {
    const interval = setInterval(() => {
      setWorkerLoc(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.00055,
        lng: prev.lng + (Math.random() - 0.5) * 0.00055,
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const steps = [
    { id: 1, title: 'Buyurtma Yaratildi', time: '19:57', status: 'done' },
    { id: 2, title: 'Usta Tasdiqladi', time: '19:57', status: 'done' },
    { id: 3, title: 'Usta Yetib Keldi', time: '19:53', status: 'done' },
    { id: 4, title: "Xizmat Ko'rsatilmoqda", time: '19:55', status: 'active' },
    { id: 5, title: "To'lov Tasdiqlandi va Shart To'lov Usulini Tanlash", time: 'Pending', status: 'pending' },
  ]

  const tileLayerUrl = isDark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="w-full max-w-[1440px] mx-auto"
    >
      <div className="mb-5">
        <h1 className={`text-[30px] font-semibold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Buyurtmani Jonli Kuzatish
        </h1>
      </div>

      <div
        className={`grid grid-cols-[1.35fr_1fr] gap-5 rounded-[28px] p-4 border backdrop-blur-2xl ${
          isDark
            ? 'bg-[linear-gradient(135deg,rgba(20,24,40,.78),rgba(13,17,31,.92))] border-white/10 shadow-[0_24px_80px_rgba(0,0,0,.55)]'
            : 'bg-[linear-gradient(135deg,rgba(255,255,255,.78),rgba(243,248,255,.92))] border-slate-300 shadow-[0_24px_70px_rgba(15,23,42,.12)]'
        }`}
      >
        <div className="relative overflow-hidden rounded-[24px] h-[430px] min-h-[430px]">
          <MapContainer
            center={[41.2984, 69.2391]}
            zoom={15}
            style={{ width: '100%', height: '100%' }}
            className="h-full w-full"
            zoomControl={false}
          >
            <style>{`
              @keyframes pulse-glow {
                0%, 100% { box-shadow: 0 0 28px rgba(168, 85, 247, .9), 0 0 60px rgba(168, 85, 247, .35), inset 0 0 14px rgba(255,255,255,.18); }
                50% { box-shadow: 0 0 36px rgba(168, 85, 247, 1), 0 0 76px rgba(168, 85, 247, .5), inset 0 0 18px rgba(255,255,255,.24); }
              }
              .leaflet-container {
                background: ${isDark ? '#0f172a' : '#f6f7fb'};
              }
              .leaflet-control-container {
                display: none;
              }
            `}</style>

            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[customerLoc.lat, customerLoc.lng]} icon={customerIcon}>
              <Popup>Siz</Popup>
            </Marker>

            <Marker position={[workerLoc.lat, workerLoc.lng]} icon={workerIcon}>
              <Popup>Usta</Popup>
            </Marker>

            <Polyline
              positions={[
                [customerLoc.lat, customerLoc.lng],
                [workerLoc.lat, workerLoc.lng],
              ]}
              color="#3b82f6"
              weight={4}
              opacity={0.92}
              dashArray="10, 6"
            />

            <MapSizeFix />
            <MapUpdater customerLoc={customerLoc} workerLoc={workerLoc} />
          </MapContainer>

          <div className="absolute left-[31%] top-8 z-20 rounded-2xl bg-slate-700/90 px-4 py-2 text-white shadow-2xl backdrop-blur-xl">
            <span className="text-[15px] font-medium">Siz</span>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.12 }}
            className={`absolute right-4 top-4 bottom-4 z-20 w-[340px] rounded-[24px] border p-4 backdrop-blur-2xl ${
              isDark
                ? 'bg-[linear-gradient(180deg,rgba(31,41,55,.94),rgba(17,24,39,.9))] border-white/10 shadow-[0_18px_50px_rgba(0,0,0,.45)]'
                : 'bg-[linear-gradient(180deg,rgba(255,255,255,.94),rgba(243,244,246,.94))] border-slate-300 shadow-[0_18px_40px_rgba(15,23,42,.14)]'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className={`text-[28px] leading-tight font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Joriy Buyurtma:
                </p>
                <p className={`text-[28px] leading-tight font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Konditsioner Servisi
                </p>
              </div>
              <button className={`rounded-full p-1 ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-700 hover:text-gray-900'}`}>
                <ChevronUp size={18} />
              </button>
            </div>

            <div className={`mt-5 rounded-2xl border px-4 py-4 ${isDark ? 'border-white/8 bg-white/[0.04]' : 'border-slate-300 bg-white'}`}>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 overflow-hidden rounded-full bg-gradient-to-br from-blue-400 to-blue-700 shadow-lg shadow-blue-500/30 flex items-center justify-center text-2xl">
                  👨‍🔧
                </div>
                <div>
                  <p className={`text-[18px] font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Usta Ismi
                  </p>
                  <p className={`text-[18px] font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Dilshod, 4.9 <span className="text-yellow-400">★</span>
                  </p>
                </div>
              </div>

              <div className={`mt-4 space-y-2 text-[16px] ${isDark ? 'text-gray-300' : 'text-slate-800'}`}>
                <div>Xizmat vaqti: 17:00</div>
                <div>Status: <span className="font-medium text-emerald-400">Yo'lda</span></div>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-[20px] border border-blue-400/40 bg-transparent py-4 text-[22px] font-light text-blue-300 shadow-[0_0_0_1px_rgba(59,130,246,.12),inset_0_0_28px_rgba(59,130,246,.06)]"
              >
                Yordam So'rash
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-[20px] border border-pink-500/40 bg-transparent py-4 text-[22px] font-light text-pink-300 shadow-[0_0_0_1px_rgba(244,114,182,.12),inset_0_0_28px_rgba(244,114,182,.06)]"
              >
                Bekor Qilish
              </motion.button>
            </div>

            <div className="absolute left-4 bottom-4">
              <div className={`rounded-2xl px-4 py-3 backdrop-blur-xl border ${isDark ? 'bg-slate-800/95 border-white/10' : 'bg-white/95 border-slate-300'} shadow-xl`}>
                <div className={`text-[14px] leading-tight ${isDark ? 'text-gray-200' : 'text-slate-900'}`}>
                  ETA: 8 min
                </div>
                <div className={`text-[14px] leading-tight ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>
                  Masofa: 1.8 km
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className={`rounded-[24px] border p-4 backdrop-blur-2xl ${isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white/55 border-slate-300'}`}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className={`text-[30px] leading-none font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Buyurtma Bosqichlari
            </h2>
            <ChevronUp size={18} className={isDark ? 'text-gray-400' : 'text-slate-700'} />
          </div>

          <div className="space-y-3">
            {steps.map((step, index) => {
              const done = step.status === 'done'
              const active = step.status === 'active'

              return (
                <motion.div
                  key={step.id}
                  whileHover={{ x: 3 }}
                  className={`rounded-2xl border px-3 py-3 ${
                    done
                      ? isDark
                        ? 'border-emerald-400/30 bg-emerald-500/10'
                        : 'border-emerald-300 bg-emerald-50'
                      : active
                      ? isDark
                        ? 'border-amber-400/40 bg-amber-500/10'
                        : 'border-amber-300 bg-amber-50'
                      : isDark
                      ? 'border-white/10 bg-white/[0.03]'
                      : 'border-slate-300 bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border ${
                      done
                        ? 'border-emerald-300 bg-emerald-400 text-slate-950'
                        : active
                        ? 'border-amber-300 bg-amber-400 text-slate-950'
                        : isDark
                        ? 'border-white/15 bg-white/5 text-gray-400'
                        : 'border-slate-300 bg-white text-gray-400'
                    }`}>
                      {done ? '✓' : active ? '⏳' : index + 1}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className={`text-[17px] leading-tight font-medium ${
                          done
                            ? isDark ? 'text-emerald-300' : 'text-emerald-700'
                            : active
                            ? isDark ? 'text-amber-300' : 'text-amber-700'
                            : isDark ? 'text-gray-400' : 'text-slate-800'
                        }`}>
                          {step.title}
                        </p>

                        <div className={`flex shrink-0 items-center gap-1 text-[14px] ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>
                          <Clock3 size={14} />
                          <span>{step.time}</span>
                        </div>
                      </div>

                      {(step.id === 2 || step.id === 3) && (
                        <div className="mt-2 flex items-center gap-2">
                          <div className={`rounded-full p-1.5 ${isDark ? 'bg-white/8 text-gray-300' : 'bg-white text-slate-700'}`}>
                            <Camera size={14} />
                          </div>
                          <div className={`rounded-full p-1.5 ${isDark ? 'bg-white/8 text-gray-300' : 'bg-white text-slate-700'}`}>
                            <MessageSquare size={14} />
                          </div>
                        </div>
                      )}

                      {step.id === 5 && (
                        <div className={`mt-2 text-[13px] ${isDark ? 'text-gray-400' : 'text-slate-700'}`}>
                          Pending
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div className={`mt-4 rounded-2xl border p-4 ${isDark ? 'border-white/10 bg-black/15' : 'border-slate-300 bg-white'}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className={`text-[18px] leading-tight font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  To'lov Tasdiqlandi va Shart
                </p>
                <p className={`text-[18px] leading-tight font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  To'lov Usulini Tanlash
                </p>
              </div>
              <span className={`rounded-full px-2 py-1 text-[13px] ${isDark ? 'bg-white/10 text-gray-300' : 'bg-slate-100 text-slate-500'}`}>
                Pending
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                { id: 'card', label: 'Karta', icon: '💳' },
                { id: 'cash', label: 'Naqd', icon: '💵' },
              ].map(method => {
                const selected = paymentMethod === method.id

                return (
                  <motion.button
                    key={method.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-[17px] transition-all ${
                      selected
                        ? isDark
                          ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                          : 'border-emerald-300 bg-emerald-50 text-emerald-700'
                        : isDark
                        ? 'border-white/10 bg-white/[0.04] text-gray-300'
                        : 'border-slate-300 bg-white text-slate-600'
                    }`}
                  >
                    <span>{method.label}</span>
                    <span>{method.icon}</span>
                  </motion.button>
                )
              })}
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className={`mt-3 w-full rounded-2xl border px-4 py-3 text-[18px] font-medium transition-all ${
                isDark
                  ? 'border-fuchsia-400/40 bg-gradient-to-r from-slate-900/50 to-slate-800/60 text-fuchsia-200'
                  : 'border-fuchsia-300 bg-gradient-to-r from-white to-fuchsia-50 text-fuchsia-700'
              }`}
            >
              To'lash <span className="ml-1">✓</span>
            </motion.button>

            <div className="mt-3 flex items-center justify-between text-[14px]">
              <button className={`flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-slate-800'}`}>
                <Phone size={14} />
                Qo'ng'iroq
              </button>
              <button className={`flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-slate-800'}`}>
                <AlertCircle size={14} />
                Yordam
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default TrackingWidget
