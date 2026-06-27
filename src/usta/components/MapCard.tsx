import { motion } from 'framer-motion';
import { useEffect, useMemo } from 'react';
import { MapPin, Clock, Navigation2, Crosshair, ZoomIn, ZoomOut } from 'lucide-react';
import { useTaskStore } from '../store';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapCardProps {
  showActions?: boolean;
  className?: string;
}

function createMarker(color: string, className?: string) {
  return L.divIcon({
    className,
    html: `<div style="width:18px;height:18px;border-radius:9999px;background:${color};border:3px solid #ffffff;box-shadow:0 0 12px ${color};"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -10],
  });
}

function MapControls({ userPosition }: { userPosition: [number, number] }) {
  const map = useMap();

  return (
    <div className="absolute left-4 bottom-4 z-[500] flex flex-col gap-2">
      <button
        onClick={() => map.zoomIn()}
        className="glass p-2 rounded-lg border border-slate-600 hover:border-cyan-400 transition-colors"
        aria-label="Zoom in"
      >
        <ZoomIn size={16} className="text-slate-200" />
      </button>
      <button
        onClick={() => map.zoomOut()}
        className="glass p-2 rounded-lg border border-slate-600 hover:border-cyan-400 transition-colors"
        aria-label="Zoom out"
      >
        <ZoomOut size={16} className="text-slate-200" />
      </button>
      <button
        onClick={() => map.flyTo(userPosition, Math.max(map.getZoom(), 14), { duration: 0.8 })}
        className="glass p-2 rounded-lg border border-slate-600 hover:border-cyan-400 transition-colors"
        aria-label="Center map"
      >
        <Crosshair size={16} className="text-cyan-300" />
      </button>
    </div>
  );
}

function AutoFollow({ userPosition, enabled }: { userPosition: [number, number]; enabled: boolean }) {
  const map = useMap();

  useEffect(() => {
    if (!enabled) {
      return;
    }
    map.panTo(userPosition, { animate: true, duration: 1 });
  }, [enabled, map, userPosition]);

  return null;
}

export default function MapCard({ showActions = true, className = '' }: MapCardProps) {
  const {
    currentTask,
    acceptTask,
    rejectTask,
    upcomingTasks,
    navigation,
    themeMode,
    stepNavigation,
  } = useTaskStore();

  useEffect(() => {
    if (navigation.status !== 'navigating') {
      return;
    }

    const timer = setInterval(() => {
      stepNavigation();
    }, 1200);

    return () => clearInterval(timer);
  }, [navigation.status, stepNavigation]);

  // Hooklar har doim bir xil tartibda chaqirilishi kerak — erta return'dan oldin
  const availableTaskPoints = useMemo(
    () => upcomingTasks.map((task) => [task.destinationLat, task.destinationLng] as [number, number]),
    [upcomingTasks]
  );

  if (!currentTask) {
    return (
      <div className="glass-lg rounded-2xl p-6 flex items-center justify-center col-span-1">
        <p className="text-slate-400">No tasks available</p>
      </div>
    );
  }

  const mapCenter: [number, number] = [navigation.userPosition.lat, navigation.userPosition.lng];
  const destination: [number, number] = [currentTask.destinationLat, currentTask.destinationLng];
  const route = navigation.routeCoordinates.length > 0 ? navigation.routeCoordinates : [mapCenter, destination];

  const userIcon = createMarker('#3b82f6', 'smooth-user-marker');
  const destinationIcon = createMarker('#ef4444');
  const taskIcon = createMarker('#22c55e');
  const tileUrl =
    themeMode === 'white'
      ? 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className={`glass-lg rounded-2xl overflow-hidden border border-slate-700 col-span-1 flex flex-col ${className}`}
    >
      {/* Map Container */}
      <div className="flex-1 relative min-h-[360px]">
        <MapContainer center={mapCenter} zoom={14} style={{ height: '100%', width: '100%' }} zoomControl={false}>
          <TileLayer url={tileUrl} />

          {/* Route Line */}
          <Polyline pathOptions={{ color: '#3b82f6', weight: 5, opacity: 0.85 }} positions={route} />

          {/* User Marker */}
          <Marker position={mapCenter} icon={userIcon}>
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">Usta joylashuvi</p>
                <p>Status: {navigation.status}</p>
              </div>
            </Popup>
          </Marker>

          {/* Destination Marker */}
          <Marker position={destination} icon={destinationIcon}>
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">Mijoz manzili</p>
                <p>{currentTask.address}</p>
              </div>
            </Popup>
          </Marker>

          {/* Available Tasks Markers */}
          {availableTaskPoints.map((point, index) => (
            <Marker key={`${point[0]}-${point[1]}`} position={point} icon={taskIcon}>
              <Popup>
                <div className="text-sm">
                  <p className="font-semibold">Bo'sh vazifa #{index + 1}</p>
                  <p>{upcomingTasks[index]?.customerName}</p>
                </div>
              </Popup>
            </Marker>
          ))}

          <AutoFollow userPosition={mapCenter} enabled={navigation.status === 'navigating'} />
          <MapControls userPosition={mapCenter} />
        </MapContainer>

        <div className="absolute left-4 top-4 glass rounded-xl px-3 py-2 border border-slate-600 z-[450]">
          <p className="text-xs text-slate-400">ETA / Masofa</p>
          <p className="text-sm font-semibold text-cyan-300">
            {navigation.etaRemaining ?? currentTask.eta} min • {navigation.distanceRemaining ?? currentTask.distance} km
          </p>
        </div>
      </div>

      {/* Info Overlay */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-xl p-4 border border-slate-700 m-4 mt-3"
      >
        <h3 className="font-semibold mb-3 text-sm">{currentTask.customerName}</h3>
        
        <div className="space-y-2 mb-4 text-xs">
          <div className="flex items-start gap-2">
            <MapPin size={14} className="text-blue-400 mt-0.5 flex-shrink-0" />
            <span className="text-slate-300">{currentTask.address}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Navigation2 size={14} className="text-cyan-400 flex-shrink-0" />
            <span className="text-slate-300">{currentTask.serviceType}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-slate-600">
            <div>
              <p className="text-slate-500 text-xs mb-1">Vaqt</p>
              <div className="flex items-center gap-1 text-blue-400 font-semibold">
                <Clock size={12} />
                <span>{navigation.etaRemaining ?? currentTask.eta} min</span>
              </div>
            </div>
            <div>
              <p className="text-slate-500 text-xs mb-1">Masofа</p>
              <p className="text-green-400 font-semibold">{navigation.distanceRemaining ?? currentTask.distance} km</p>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-600">
            <p className="text-slate-500 text-xs mb-2">Narx</p>
            <p className="text-xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              ${currentTask.price}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        {showActions && (
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => acceptTask(currentTask.id)}
              disabled={currentTask.status !== 'pending'}
              className={`flex-1 py-2.5 px-3 rounded-lg font-semibold text-sm transition-all
                ${currentTask.status !== 'pending'
                  ? 'bg-green-600/50 text-green-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white glow-green hover:shadow-lg'
                }`}
            >
              ✓ Qabul Qilish
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => rejectTask(currentTask.id)}
              disabled={currentTask.status !== 'pending'}
              className={`flex-1 py-2.5 px-3 rounded-lg font-semibold text-sm transition-all border
                ${currentTask.status !== 'pending'
                  ? 'border-red-600/50 text-red-600/50 cursor-not-allowed'
                  : 'border-red-500 text-red-400 hover:bg-red-500/10 glow-red'
                }`}
            >
              ✕ Rad Etish
            </motion.button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
