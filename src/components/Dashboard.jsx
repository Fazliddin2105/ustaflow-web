import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { renderToStaticMarkup } from 'react-dom/server';
import { YMaps, Map, Placemark, Polyline, ZoomControl, TypeSelector } from '@pbe/react-yandex-maps';
import { ClipboardList, Clock3, Wallet2, Wrench, X, Package } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useOrderStore } from '../store/orderStore';
import { useWorkerStore } from '../store/workerStore';
import { formatCurrency } from '../utils/constants';

const weeklyData = [
  { day: 'Dush', orders: 3 },
  { day: 'Sesh', orders: 2 },
  { day: 'Chor', orders: 4 },
  { day: 'Pay', orders: 3 },
  { day: 'Juma', orders: 4 },
  { day: 'Shan', orders: 5 },
  { day: 'Yak', orders: 1 },
];

const statusConfig = {
  pending: { label: 'Kutishda', className: 'bg-slate-100 text-slate-600' },
  active: { label: 'Bajarilyapti', className: 'bg-blue-100 text-blue-700' },
  done: { label: 'Tugallandi', className: 'bg-emerald-100 text-emerald-700' },
};

const workerProfileImages = {
  1: 'https://i.pravatar.cc/96?img=12',
  2: 'https://i.pravatar.cc/96?img=32',
  3: 'https://i.pravatar.cc/96?img=53',
  4: 'https://i.pravatar.cc/96?img=68',
};

const serviceCenter = {
  lat: 41.2995,
  lng: 69.2401,
};

const getDistanceKm = (lat1, lon1, lat2, lon2) => {
  const toRad = (value) => (value * Math.PI) / 180;
  const earthKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthKm * c;
};

const getWorkerState = (worker, assignedOrder) => {
  if (assignedOrder) {
    return { label: "Yo'lda", className: 'bg-amber-100 text-amber-700', markerColor: '#f59e0b' };
  }

  if (worker.status === 'on_job') {
    return { label: 'Band', className: 'bg-amber-100 text-amber-700', markerColor: '#f59e0b' };
  }

  if (worker.status === 'inactive') {
    return { label: "Bo'ldi", className: 'bg-red-100 text-red-700', markerColor: '#ef4444' };
  }

  return { label: "Bo'sh", className: 'bg-emerald-100 text-emerald-700', markerColor: '#22c55e' };
};

const cardStyle = 'rounded-xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]';

const IconBox = ({ Icon, className }) => (
  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${className}`}>
    <Icon size={20} />
  </div>
);

const iconToDataUrl = (Icon, background, stroke = '#ffffff') => {
  const markup = renderToStaticMarkup(
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44">
      <circle cx="22" cy="22" r="20" fill={background} stroke="#ffffff" strokeWidth="3" />
      <g transform="translate(10 10)">
        <Icon size={24} stroke={stroke} strokeWidth={2.2} />
      </g>
    </svg>
  );

  return `data:image/svg+xml;utf8,${encodeURIComponent(markup)}`;
};

const defaultWorkerIconUrl = iconToDataUrl(Wrench, '#22c55e');
const onWayWorkerIconUrl = iconToDataUrl(Wrench, '#f59e0b');
const busyWorkerIconUrl = iconToDataUrl(Wrench, '#f59e0b');
const inactiveWorkerIconUrl = iconToDataUrl(Wrench, '#ef4444');
const orderIconUrl = iconToDataUrl(Package, '#f59e0b');

export const Dashboard = () => {
  const { orders, getOrderStats } = useOrderStore();
  const { workers, updateWorkerLocation } = useWorkerStore();

  const [mapWorkers, setMapWorkers] = useState(workers);
  const [liveTracking, setLiveTracking] = useState(true);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [mapState, setMapState] = useState({ center: [41.2995, 69.2401], zoom: 13 });

  // getOrderStats() har renderda buyurtmalardan hisoblaydi (arzon, doim dolzarb)
  const stats = getOrderStats();

  useEffect(() => {
    setMapWorkers(workers);
  }, [workers]);

  useEffect(() => {
    if (!liveTracking) {
      return undefined;
    }

    const centerLat = 41.2995;
    const centerLng = 69.2401;

    const interval = setInterval(() => {
      setMapWorkers((prev) =>
        prev.map((worker) => {
          const nextLat = centerLat + (Math.random() - 0.5) * 0.04;
          const nextLng = centerLng + (Math.random() - 0.5) * 0.04;
          updateWorkerLocation(worker.id, nextLat, nextLng);
          return { ...worker, latitude: nextLat, longitude: nextLng };
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [liveTracking, updateWorkerLocation]);

  const activeOrders = orders.filter((order) => order.status !== 'done');
  const inProgressOrders = orders.filter((order) => order.status === 'active');
  const activeWorkers = mapWorkers.filter((worker) => worker.status !== 'inactive');
  const recentOrders = [...orders].slice(0, 4);
  const activeWorkerLocation = activeWorkers[0] || mapWorkers[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-5"
    >
      <div>
        <h3 className="mt-3 text-lg font-semibold text-slate-900">Kunlik Ko'rsatkichlar</h3>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <motion.div whileHover={{ y: -4 }} className={`${cardStyle} p-4`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">Bugungi Buyurtmalar</p>
                <p className="mt-2 text-[30px] font-semibold text-slate-900">{stats.todayOrders}</p>
              </div>
              <IconBox Icon={ClipboardList} className="bg-blue-100 text-blue-600" />
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -4 }} className={`${cardStyle} p-4`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">Jarayonda</p>
                <p className="mt-2 text-[30px] font-semibold text-slate-900">{stats.active}</p>
              </div>
              <IconBox Icon={Clock3} className="bg-sky-100 text-sky-600" />
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -4 }} className={`${cardStyle} p-4`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">Tugallangan</p>
                <p className="mt-2 text-[30px] font-semibold text-slate-900">{stats.done}</p>
              </div>
              <IconBox Icon={Wrench} className="bg-emerald-100 text-emerald-600" />
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -4 }} className={`${cardStyle} p-4`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">Tushum</p>
                <p className="mt-2 text-[30px] font-semibold text-slate-900">{formatCurrency(stats.totalRevenue)}</p>
              </div>
              <IconBox Icon={Wallet2} className="bg-violet-100 text-violet-600" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <motion.section whileHover={{ y: -3 }} className={`xl:col-span-2 ${cardStyle} p-3`}>
          <div className="mb-3 flex items-center justify-between rounded-xl px-2 py-1">
            <h3 className="text-[17px] font-semibold text-slate-900">Faol Buyurtmalar Xaritasi</h3>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                {activeWorkers.length} available
              </span>
              <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                {inProgressOrders.length} in-progress
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white">
            <div className="absolute left-4 top-4 z-20 flex flex-wrap gap-2">
              <span className="rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-medium text-emerald-700 shadow-sm">Bo'sh</span>
              <span className="rounded-full border border-amber-200 bg-white px-2.5 py-1 text-[11px] font-medium text-amber-700 shadow-sm">Band</span>
              <span className="rounded-full border border-amber-200 bg-white px-2.5 py-1 text-[11px] font-medium text-amber-700 shadow-sm">Yo'lda</span>
            </div>

            <div className="absolute right-4 top-4 z-20 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-sm">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Controls</p>
              <div className="mb-2 flex items-center gap-2 rounded-xl border border-slate-200 px-2 py-1.5 text-xs text-slate-600">
                <span className="inline-block h-2 w-2 rounded-full bg-blue-500" />
                Zoom + Layers
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-2 py-1.5">
                <span className="text-xs font-medium text-slate-600">Live tracking</span>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={liveTracking}
                    onChange={(event) => setLiveTracking(event.target.checked)}
                    className="peer sr-only"
                  />
                  <div className="peer h-5 w-10 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow after:transition-all peer-checked:bg-blue-600 peer-checked:after:translate-x-5" />
                </label>
              </div>
            </div>

            <div className="relative h-[330px] overflow-hidden bg-[#f7f7f1]">
              <YMaps query={{ apikey: '4a5c5499-a000-4226-9892-fd8635286cbc', lang: 'uz_UZ' }}>
                <Map
                  state={mapState}
                  style={{ width: '100%', height: '100%' }}
                  onBoundsChange={(event) => {
                    setMapState({
                      center: event.get('newCenter'),
                      zoom: event.get('newZoom'),
                    });
                  }}
                >
                  <ZoomControl options={{ position: { right: 18, top: 104 } }} />
                  <TypeSelector options={{ position: { right: 18, top: 176 } }} />

                  {activeOrders.map((order) => {
                    const worker = mapWorkers.find((item) => item.id === order.workerId) || activeWorkerLocation;

                    return (
                      <Polyline
                        key={`route-${order.id}`}
                        geometry={[
                          [worker.latitude, worker.longitude],
                          [order.location.lat, order.location.lng],
                        ]}
                        options={{
                          strokeColor: '#2563eb',
                          strokeWidth: 3,
                          strokeOpacity: 0.85,
                        }}
                      />
                    );
                  })}

                  {mapWorkers.map((worker) => {
                    const assignedOrder = activeOrders.find((order) => order.workerId === worker.id);
                    const workerState = getWorkerState(worker, assignedOrder);
                    const distanceKm = getDistanceKm(serviceCenter.lat, serviceCenter.lng, worker.latitude, worker.longitude);
                    const iconHref =
                      workerState.label === "Yo'lda"
                        ? onWayWorkerIconUrl
                        : workerState.label === 'Band'
                          ? busyWorkerIconUrl
                          : workerState.label === "Bo'ldi"
                            ? inactiveWorkerIconUrl
                            : defaultWorkerIconUrl;
                    const shortName = worker.name.split(' ')[0];

                    return (
                      <Placemark
                        key={worker.id}
                        geometry={[worker.latitude, worker.longitude]}
                        onClick={() => {
                          setSelectedWorker(worker);
                          setMapState({
                            center: [worker.latitude, worker.longitude],
                            zoom: 16,
                          });
                        }}
                        options={{
                          iconLayout: 'default#image',
                          iconImageHref: iconHref,
                          iconImageSize: [36, 36],
                          iconImageOffset: [-18, -18],
                        }}
                        properties={{
                          balloonContent: `
                            <div style="font-family: Inter, sans-serif; min-width: 180px; padding: 2px 0;">
                              <div style="font-weight: 600; color: #0f172a; margin-bottom: 4px;">${worker.name}</div>
                              <div style="font-size: 12px; color: #64748b; margin-bottom: 2px;">${worker.specialty}</div>
                              <div style="font-size: 12px; color: #334155;">Status: ${workerState.label}</div>
                              <div style="font-size: 12px; color: #334155;">Masofa: ${distanceKm.toFixed(1)} km</div>
                            </div>
                          `,
                          iconCaption: `${shortName} • ${workerState.label}`,
                        }}
                      />
                    );
                  })}

                  {activeOrders.map((order) => (
                    <Placemark
                      key={order.id}
                      geometry={[order.location.lat, order.location.lng]}
                      options={{
                        iconLayout: 'default#image',
                        iconImageHref: orderIconUrl,
                        iconImageSize: [34, 34],
                        iconImageOffset: [-17, -17],
                      }}
                      properties={{
                        balloonContent: `
                          <div style="font-family: Inter, sans-serif; min-width: 180px; padding: 2px 0;">
                            <div style="font-weight: 600; color: #0f172a; margin-bottom: 4px;">${order.id}</div>
                            <div style="font-size: 12px; color: #64748b; margin-bottom: 2px;">${order.clientName}</div>
                            <div style="font-size: 12px; color: #334155;">Service: ${order.service}</div>
                          </div>
                        `,
                        iconCaption: 'Buyurtma',
                      }}
                    />
                  ))}
                </Map>
              </YMaps>

              {selectedWorker && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-16 left-1/2 z-30 w-[320px] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedWorker(null)}
                    className="absolute right-3 top-3 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  >
                    <X size={14} />
                  </button>
                  <div className="flex items-start gap-3">
                    <img
                      src={workerProfileImages[selectedWorker.id] || 'https://i.pravatar.cc/96?img=10'}
                      alt={selectedWorker.name}
                      className="h-14 w-14 rounded-full border border-slate-200 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-base font-semibold text-slate-900">{selectedWorker.name}</p>
                      <p className="text-sm text-slate-500">{selectedWorker.specialty}</p>
                      <p className="mt-1 text-xs text-slate-500">📍 Toshkent markazi • ⭐ {selectedWorker.rating}</p>
                      <p className="text-xs text-slate-500">
                        Masofa: {getDistanceKm(serviceCenter.lat, serviceCenter.lng, selectedWorker.latitude, selectedWorker.longitude).toFixed(1)} km
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="absolute bottom-4 left-4 z-20 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 text-xs text-slate-600 shadow-md backdrop-blur-sm">
                Routes live • Updates every 5s
              </div>
            </div>
          </div>
        </motion.section>

        <motion.aside whileHover={{ y: -3 }} className={`${cardStyle} p-4`}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[17px] font-semibold text-slate-900">Faol Ustalar Statusi</h3>
            <span className="text-slate-400">⋯</span>
          </div>

          <div className="space-y-2">
            {mapWorkers.map((worker) => {
              const assignedOrder = activeOrders.find((order) => order.workerId === worker.id);
              const workerState = getWorkerState(worker, assignedOrder);
              const distanceKm = getDistanceKm(serviceCenter.lat, serviceCenter.lng, worker.latitude, worker.longitude);

              return (
                <div key={worker.id} className="rounded-xl border border-slate-200 px-3 py-2 transition hover:bg-slate-50">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <img
                        src={workerProfileImages[worker.id] || 'https://i.pravatar.cc/96?img=10'}
                        alt={worker.name}
                        className="h-11 w-11 rounded-full border border-slate-200 object-cover shadow-sm"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="truncate font-semibold text-slate-900">{worker.name}</p>
                          <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${workerState.className}`}>
                            {workerState.label}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          Current task: {assignedOrder ? `${assignedOrder.clientName}, ${assignedOrder.service}` : 'Bajarilmoqda, ETA 5min'}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">Masofa: {distanceKm.toFixed(1)} km (Servis markazidan)</p>
                      </div>
                    </div>
                    <span className="pt-2 text-slate-300">›</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.aside>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <motion.section whileHover={{ y: -3 }} className={`${cardStyle} xl:col-span-2 p-4`}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[17px] font-semibold text-slate-900">So'nggi Buyurtmalar</h3>
            <span className="text-slate-400">⋯</span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-sm text-slate-500">
                  <th className="px-3 py-1">Order ID</th>
                  <th className="px-3 py-1">Mijoz</th>
                  <th className="px-3 py-1">Usta</th>
                  <th className="px-3 py-1">Status</th>
                  <th className="px-3 py-1">Vahum</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => {
                  const worker = mapWorkers.find((item) => item.id === order.workerId);
                  const badge = statusConfig[order.status];

                  return (
                    <tr key={order.id} className="bg-slate-50">
                      <td className="rounded-l-xl px-3 py-3 text-sm font-semibold text-slate-900">{order.id.replace('ORD-', '117')}</td>
                      <td className="px-3 py-3 text-sm text-slate-700">{order.clientName}</td>
                      <td className="px-3 py-3 text-sm text-slate-700">
                        <div className="flex items-center gap-2">
                          <img
                            src={worker ? (workerProfileImages[worker.id] || 'https://i.pravatar.cc/64?img=5') : 'https://i.pravatar.cc/64?img=5'}
                            alt={worker?.name || 'Usta'}
                            className="h-7 w-7 rounded-full border border-slate-200 object-cover"
                          />
                          <span>{worker?.name || 'Tayinlanmagan'}</span>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-sm">
                        <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${badge.className}`}>
                          {badge.label}
                        </span>
                      </td>
                      <td className="rounded-r-xl px-3 py-3 text-sm font-semibold text-slate-900">
                        {formatCurrency(order.price)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.section>

        <motion.section whileHover={{ y: -3 }} className={`${cardStyle} p-4`}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[17px] font-semibold text-slate-900">Statistika</h3>
            <span className="text-slate-400">⋯</span>
          </div>
          <p className="mb-3 text-sm text-slate-500">Haftalik Buyurtmalar Soni</p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip
                  cursor={{ fill: 'rgba(59,130,246,0.08)' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                />
                <Bar dataKey="orders" fill="#3b82f6" radius={[8, 8, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};
