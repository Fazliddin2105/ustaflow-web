import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { YMaps, Map, Placemark, ZoomControl } from '@pbe/react-yandex-maps';
import { useWorkerStore } from '../store/workerStore';
import { useOrderStore } from '../store/orderStore';

// Worker marker component with custom styling
const WorkerMarker = ({ worker, isSelected, onSelect }) => {
  const color = isSelected ? '#00f5a0' : '#00d9ff';
  const iconComponent = () => (
    <div
      style={{
        background: `linear-gradient(135deg, #00d9ff 0%, #00f5a0 100%)`,
        border: `3px solid white`,
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '20px',
        boxShadow: `0 0 20px rgba(0, 217, 255, 0.8)`,
        cursor: 'pointer',
      }}
      onClick={onSelect}
    >
      👷
    </div>
  );

  return (
    <Placemark
      key={worker.id}
      geometry={[worker.latitude, worker.longitude]}
      properties={{
        balloonContentBody: `
          <div style="color: white; font-family: arial;">
            <h4 style="margin: 5px 0; font-weight: bold;">${worker.name}</h4>
            <p style="margin: 3px 0; font-size: 12px;">${worker.specialty}</p>
            <p style="margin: 3px 0; font-size: 12px;">⭐ ${worker.rating}</p>
          </div>
        `,
      }}
      modules={['geoObject.addon.balloon']}
      options={{
        iconLayout: 'default#image',
        iconImageHref: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxOCIgZmlsbD0idXJsKCNncmFkdWFsKSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIi8+PHRleHQgeD0iMjAiIHk9IjI1IiBmb250LXNpemU9IjIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7wn46XPC90ZXh0Pjwvc3ZnPg==',
        iconImageSize: [40, 40],
        iconImageOffset: [-20, -20],
        hideIconOnBalloonOpen: false,
      }}
    />
  );
};

// Order marker component
const OrderMarker = ({ order }) => {
  return (
    <Placemark
      key={order.id}
      geometry={[order.location.lat, order.location.lng]}
      properties={{
        balloonContentBody: `
          <div style="color: white; font-family: arial;">
            <h4 style="margin: 5px 0; font-weight: bold;">${order.id}</h4>
            <p style="margin: 3px 0; font-size: 12px;">${order.clientName}</p>
            <p style="margin: 3px 0; font-size: 12px;">${order.service}</p>
          </div>
        `,
      }}
      modules={['geoObject.addon.balloon']}
      options={{
        iconLayout: 'default#image',
        iconImageHref: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzUiIGhlaWdodD0iMzUiIHZpZXdCb3g9IjAgMCAzNSAzNSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxNy41IiBjeT0iMTcuNSIgcj0iMTYiIGZpbGw9IiNkOTQ2ZWYiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMyIvPjx0ZXh0IHg9IjE3LjUiIHk9IjIyIiBmb250LXNpemU9IjE4IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7wn46mPC90ZXh0Pjwvc3ZnPg==',
        iconImageSize: [35, 35],
        iconImageOffset: [-17.5, -17.5],
        hideIconOnBalloonOpen: false,
      }}
    />
  );
};

export const InteractiveMap = () => {
  const { workers, updateWorkerLocation } = useWorkerStore();
  const { orders } = useOrderStore();
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [animatingWorkers, setAnimatingWorkers] = useState(workers);
  const [realTimeTracking, setRealTimeTracking] = useState(true);
  const [mapCenter, setMapCenter] = useState([41.2995, 69.2401]);
  const [zoom, setZoom] = useState(13);

  // Tashkent center coordinates
  const centerLat = 41.2995;
  const centerLng = 69.2401;

  // Simulate worker movement
  useEffect(() => {
    if (!realTimeTracking) return;
    
    const interval = setInterval(() => {
      setAnimatingWorkers((prev) =>
        prev.map((worker) => {
          const randomLat = centerLat + (Math.random() - 0.5) * 0.05;
          const randomLng = centerLng + (Math.random() - 0.5) * 0.05;
          updateWorkerLocation(worker.id, randomLat, randomLng);
          return {
            ...worker,
            latitude: randomLat,
            longitude: randomLng,
          };
        })
      );
    }, 5000); // Her 5 soniyada update

    return () => clearInterval(interval);
  }, [realTimeTracking]);

  const activeOrders = orders.filter(o => o.status === 'active');
  const activeWorkers = workers.filter(w => w.status !== 'inactive');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Map Container with Yandex Maps */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20 overflow-hidden"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold">🗺️ Real-Vaqta Kuzatish - Tashkent Xarita</h3>
          <div className="flex gap-2 items-center">
            <label className="flex items-center gap-2 cursor-pointer glass px-3 py-1 rounded-lg">
              <input
                type="checkbox"
                checked={realTimeTracking}
                onChange={(e) => setRealTimeTracking(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm">Real-Vaqta</span>
            </label>
            <span className="text-sm px-3 py-1 glass rounded-lg">
              👷 {activeWorkers.length} usta
            </span>
            <span className="text-sm px-3 py-1 glass rounded-lg">
              📦 {activeOrders.length} buyurtma
            </span>
          </div>
        </div>

        {/* Yandex Map */}
        <div className="rounded-lg overflow-hidden border border-neon-blue/20" style={{ height: '500px' }}>
          <YMaps query={{ apikey: '4a5c5499-a000-4226-9892-fd8635286cbc', lang: 'uz_UZ' }}>
            <Map
              state={{
                center: mapCenter,
                zoom: zoom,
                type: 'yandex#map',
              }}
              style={{ width: '100%', height: '100%' }}
              onBoundsChange={(e) => {
                setZoom(e.get('newZoom'));
                const newCenter = e.get('newCenter');
                setMapCenter(newCenter);
              }}
            >
              <ZoomControl />

              {/* Worker Markers */}
              {animatingWorkers.map((worker) => (
                <WorkerMarker
                  key={worker.id}
                  worker={worker}
                  isSelected={selectedWorker?.id === worker.id}
                  onSelect={() => setSelectedWorker(worker)}
                />
              ))}

              {/* Order Markers */}
              {activeOrders.map((order) => (
                <OrderMarker key={order.id} order={order} />
              ))}
            </Map>
          </YMaps>
        </div>

        {/* Map Controls Info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <div className="glass p-4 rounded-lg border border-neon-blue/20">
            <h4 className="font-semibold mb-2 text-sm">🗺️ Legend</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-green" style={{boxShadow: '0 0 10px rgba(0,217,255,0.8)'}}></div>
                <span>Faol ustalar</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-neon-purple" style={{boxShadow: '0 0 10px rgba(217,70,239,0.8)'}}></div>
                <span>Faol buyurtmalar</span>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="glass p-4 rounded-lg border border-neon-blue/20">
            <h4 className="font-semibold mb-2 text-sm">📊 Statistika</h4>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Ustalar:</span>
                <span className="font-bold text-neon-blue">{workers.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Faol:</span>
                <span className="font-bold text-neon-green">{activeWorkers.length}</span>
              </div>
            </div>
          </div>

          {/* Order Stats */}
          <div className="glass p-4 rounded-lg border border-neon-blue/20">
            <h4 className="font-semibold mb-2 text-sm">📦 Buyurtmalar</h4>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Jami:</span>
                <span className="font-bold text-neon-purple">{orders.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Faol:</span>
                <span className="font-bold text-neon-green">{activeOrders.length}</span>
              </div>
            </div>
          </div>

          {/* Selected Worker Info */}
          {selectedWorker && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-4 rounded-lg border border-neon-green/50"
            >
              <h4 className="font-semibold mb-2 text-sm">👤 Tanlangan</h4>
              <div className="space-y-1 text-xs">
                <div>
                  <p className="text-gray-400">{selectedWorker.name}</p>
                  <p className="font-bold text-neon-green">{selectedWorker.specialty}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Workers Panel - Right Sidebar */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20"
      >
        <h3 className="text-lg font-semibold mb-4">👷 Faol Ustalar Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeWorkers.map((worker) => {
            const assignedOrder = activeOrders.find(o => o.workerId === worker.id);
            const isSelected = selectedWorker?.id === worker.id;
            return (
              <motion.div
                key={worker.id}
                whileHover={{ y: -5, scale: 1.02 }}
                onClick={() => setSelectedWorker(worker)}
                className={`glass p-4 rounded-lg cursor-pointer transition-all ${
                  isSelected
                    ? 'border-neon-green/50 bg-neon-green/10'
                    : 'border-neon-blue/20'
                }`}
              >
                <div className="text-3xl mb-2">{worker.avatar || '👷'}</div>
                <h4 className="font-bold text-sm">{worker.name}</h4>
                <p className="text-xs text-gray-400 mb-2">{worker.specialty}</p>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Status:</span>
                    <span className={`font-bold ${
                      worker.status === 'active' ? 'text-neon-green' : 'text-yellow-400'
                    }`}>
                      {worker.status === 'active' ? "Bo'sh" : "Band"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Rating:</span>
                    <span className="text-neon-green">⭐ {worker.rating}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Ishlar:</span>
                    <span className="font-bold">{worker.completedJobs}</span>
                  </div>
                  {assignedOrder && (
                    <div className="bg-neon-blue/20 p-2 rounded mt-2">
                      <p className="font-semibold text-neon-blue text-xs">{assignedOrder.id}</p>
                      <p className="text-gray-400 text-xs">{assignedOrder.service}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Active Orders Section */}
      <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-xl border border-neon-blue/20"
      >
        <h3 className="text-lg font-semibold mb-4">📦 So'nggi Buyurtmalar Xaritasi</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeOrders.slice(0, 6).map((order) => {
            const worker = workers.find(w => w.id === order.workerId);
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass p-4 rounded-lg border border-neon-purple/20 hover:border-neon-purple/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-bold text-sm">{order.id}</h4>
                  <span className={`text-xs px-2 py-1 rounded ${
                    order.status === 'active' 
                      ? 'bg-neon-green/20 text-neon-green' 
                      : 'bg-yellow-400/20 text-yellow-400'
                  }`}>
                    {order.status === 'active' ? 'Jarayonda' : 'Soon'}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mb-2 line-clamp-1">{order.clientName}</p>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Xizmat:</span>
                    <span className="font-semibold">{order.service}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Usta:</span>
                    <span className="font-semibold text-neon-blue">{worker?.name || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Narxi:</span>
                    <span className="font-semibold text-neon-green">{(order.price / 1000000).toFixed(1)}M</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};
