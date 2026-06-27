import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  isDark: false,
  toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
}))

export const useAppStore = create((set) => ({
  currentPage: 'home',
  setCurrentPage: (page) => set({ currentPage: page }),
  orders: [
    {
      id: 1,
      service: 'Uy tozalash',
      status: 'tugallandi',
      date: '2026-03-15',
      amount: '150,000',
      worker: 'Alisher',
    },
    {
      id: 2,
      service: 'Elektr ta\'mirlash',
      status: 'bajarilmoqda',
      date: '2026-04-05',
      amount: '280,000',
      worker: 'Karim',
    },
    {
      id: 3,
      service: 'Suvni ta\'mirlash',
      status: 'yolda',
      date: '2026-04-07',
      amount: '200,000',
      worker: 'Jonibek',
    },
    {
      id: 4,
      service: 'Bo\'yash ishi',
      status: 'kutilyapti',
      date: '2026-04-07',
      amount: '350,000',
      worker: 'To\'xtasinov',
    },
  ],
  selectedOrder: null,
  setSelectedOrder: (order) => set({ selectedOrder: order }),
  notifications: [
    { id: 1, text: 'Yangi buyurtma uchun Karim taklif qilindi', time: '5 min oldin', read: false },
    { id: 2, text: 'Alisher vazifani tugatdi', time: '1 soat oldin', read: true },
  ],
  payments: [
    { id: 1, method: 'Karta', amount: '150,000', date: '2026-03-15', status: 'tugatildi' },
    { id: 2, method: 'Naqd', amount: '280,000', date: '2026-02-10', status: 'tugatildi' },
    { id: 3, method: 'Karta', amount: '200,000', date: '2026-04-07', status: 'kutilmoqda' },
  ],
}))

// Simulated live tracking store
export const useLiveTrackingStore = create((set) => ({
  currentWorker: {
    id: 1,
    name: 'Jonibek',
    rating: 4.8,
    status: 'yolda',
    phone: '+998901234567',
    avatar: '👨‍🔧',
  },
  customerLocation: { lat: 41.2995, lng: 69.2401 }, // Tashkent
  workerLocation: { lat: 41.2975, lng: 69.2380 },
  eta: '8 min',
  distance: '2.3 km',
  route: [],
  updateWorkerLocation: (lat, lng) => set((state) => ({
    workerLocation: { lat, lng }
  })),
}))
