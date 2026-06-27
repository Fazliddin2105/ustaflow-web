import { create } from 'zustand';
import { api } from '../api';

// Backend holati -> owner UI holati
const STATUS_MAP = {
  yaratildi: 'pending',
  tasdiqlandi: 'active',
  jarayonda: 'active',
  tugatildi: 'done',
  "to'landi": 'done',
  bekor_qilindi: 'pending',
};

// Backend buyurtma -> owner UI shakli (sharh + rasmlar bilan)
function mapOrder(o) {
  return {
    id: o.id,
    clientName: o.mijoz || 'Mijoz',
    clientPhone: '',
    service: o.xizmat_turi,
    status: STATUS_MAP[o.holat] || 'pending',
    price: o.narx || 0,
    paymentStatus: o.holat === "to'landi" ? 'paid' : 'pending',
    paymentMethod: 'cash',
    createdAt: (o.vaqt || '').replace('T', ' ').slice(0, 16),
    assignedTo: o.usta_ismi || null,
    workerId: o.usta_id || null,
    description: o.xizmat_turi,
    location: { lat: o.lat, lng: o.lng },
    notes: o.manzil || '',
    // Sharh va rasmlar (hammaga ko'rinadi)
    reyting: o.reyting,
    sharh: o.sharh,
    rasmlar: (o.rasmlar || []).map((u) => (u.startsWith('http') ? u : api.base + u)),
    shoshilinch: o.shoshilinch,
  };
}

const dummyOrders = [
  {
    id: 'ORD-001',
    clientName: 'Alisher Yo\'ldashev',
    clientPhone: '+998 91 123-45-67',
    service: 'Motorning ta\'mirlash',
    status: 'active', // pending, active, done
    price: 250000,
    paymentStatus: 'pending', // pending, paid
    paymentMethod: 'cash', // cash, card
    createdAt: '2024-01-15 08:30',
    assignedTo: 'Rustam Akbarov',
    workerId: '1',
    description: 'Motorni va transmisiyani tekshirish',
    location: { lat: 41.2995, lng: 69.2401 },
    notes: 'Tez bajarilishi kerak',
  },
  {
    id: 'ORD-002',
    clientName: 'Gulnora Askarova',
    clientPhone: '+998 94 567-89-01',
    service: 'Elektrosim',
    status: 'pending',
    price: 150000,
    paymentStatus: 'pending',
    paymentMethod: 'card',
    createdAt: '2024-01-15 09:15',
    assignedTo: null,
    workerId: null,
    description: 'Uy ringini ta\'mirlash',
    location: { lat: 41.3051, lng: 69.2404 },
    notes: 'Shaxarning o\'rtasida',
  },
  {
    id: 'ORD-003',
    clientName: 'Qodirjon Rajabov',
    clientPhone: '+998 93 456-78-90',
    service: 'Santexnika',
    status: 'done',
    price: 180000,
    paymentStatus: 'paid',
    paymentMethod: 'cash',
    createdAt: '2024-01-14 14:20',
    assignedTo: 'Mirjalol Bekmurotov',
    workerId: '2',
    description: 'Vanna xonasingni ta\'mirlash',
    location: { lat: 41.3156, lng: 69.2481 },
    notes: 'Ish tugallandi',
  },
  {
    id: 'ORD-004',
    clientName: 'Shirinbonu Karimova',
    clientPhone: '+998 90 234-56-78',
    service: 'Motorning ta\'mirlash',
    status: 'active',
    price: 320000,
    paymentStatus: 'pending',
    paymentMethod: 'card',
    createdAt: '2024-01-15 10:45',
    assignedTo: 'Rustam Akbarov',
    workerId: '1',
    description: 'Turboni ta\'mirlash',
    location: { lat: 41.2874, lng: 69.2210 },
    notes: 'Maxsusy jihozlar kerak',
  },
  {
    id: 'ORD-005',
    clientName: 'Baxtiyor Shodmonov',
    clientPhone: '+998 92 345-67-89',
    service: 'Santexnika',
    status: 'pending',
    price: 200000,
    paymentStatus: 'pending',
    paymentMethod: 'cash',
    createdAt: '2024-01-15 11:00',
    assignedTo: null,
    workerId: null,
    description: 'Sink va lavabo o\'rnatish',
    location: { lat: 41.3286, lng: 69.2630 },
    notes: '',
  },
];

export const useOrderStore = create((set, get) => ({
  orders: dummyOrders,
  selectedOrder: null,
  loading: false,

  // Backenddan (SQLite bazadan) buyurtmalarni yuklaydi — real, doimiy ma'lumot
  fetchOrders: async () => {
    set({ loading: true });
    try {
      const data = await api.listOrders();
      set({ orders: (data.items || []).map(mapOrder), loading: false });
    } catch {
      set({ loading: false }); // backend ishlamasa — dummy qoladi
    }
  },

  getOrderStats: () => {
    const today = dummyOrders.filter(o => o.createdAt.includes('2024-01-15'));
    const pending = dummyOrders.filter(o => o.status === 'pending').length;
    const active = dummyOrders.filter(o => o.status === 'active').length;
    const done = dummyOrders.filter(o => o.status === 'done').length;
    const totalRevenue = dummyOrders
      .filter(o => o.paymentStatus === 'paid')
      .reduce((sum, o) => sum + o.price, 0);

    return {
      todayOrders: today.length,
      pending,
      active,
      done,
      totalRevenue,
    };
  },

  createOrder: (orderData) => {
    const newOrder = {
      ...orderData,
      id: `ORD-${(dummyOrders.length + 1).toString().padStart(3, '0')}`,
      status: 'pending',
      paymentStatus: 'pending',
      createdAt: new Date().toLocaleString(),
      assignedTo: null,
      workerId: null,
    };
    set((state) => ({
      orders: [newOrder, ...state.orders],
    }));
    return newOrder;
  },

  updateOrder: (orderId, updates) => {
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === orderId ? { ...order, ...updates } : order
      ),
    }));
  },

  assignOrder: (orderId, workerId, workerName) => {
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === orderId
          ? { ...order, workerId, assignedTo: workerName, status: 'active' }
          : order
      ),
    }));
  },

  completeOrder: (orderId) => {
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === orderId ? { ...order, status: 'done' } : order
      ),
    }));
  },

  selectOrder: (orderId) => {
    set((state) => ({
      selectedOrder: state.orders.find(o => o.id === orderId) || null,
    }));
  },
}));
