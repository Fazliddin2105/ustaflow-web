// Uzbek translations
export const uz = {
  // Navigation
  dashboard: 'Asosiy sahifa',
  orders: 'Buyurtmalar',
  workers: 'Ustalar',
  customers: 'Mijozlar',
  analytics: 'Tahlil',
  settings: 'Sozlamalar',
  logout: 'Chiqish',

  // Dashboard
  todayOrders: 'Bugungi buyurtmalar',
  inProgress: 'Jarayonda',
  completed: 'Tugallangan',
  revenue: 'Daromad',
  stats: 'Statistika',
  liveMap: 'Jonli xarita',
  ordersTable: 'Buyurtmalar jadvali',
  revenueChart: 'Daromad diagrammasi',

  // Orders
  clientName: 'Mijozning ismi',
  serviceType: 'Xizmat turi',
  status: 'Holati',
  price: 'Narxi',
  pending: 'Kutilmoqda',
  active: 'Faol',
  done: 'Tugallangan',
  createOrder: 'Yangi buyurtma',
  assignWorker: 'Ustaga topshirish',
  markComplete: 'Tugallandi deb belgilash',
  
  // Workers
  workerName: 'Usta ismi',
  specialty: 'Ixtisosligi',
  availability: 'Mavjudligi',
  activeWorkers: 'Faol ustalar',
  allWorkers: 'Barcha ustalar',
  
  // Payments
  paymentStatus: 'To\'lov holati',
  paymentMethod: 'To\'lov usuli',
  cash: 'Naqd',
  card: 'Karta',
  paid: 'To\'landi',
  unpaid: 'To\'lanmagan',
  
  // Actions
  accept: 'Qabul qilish',
  reject: 'Rad etish',
  complete: 'Tugallash',
  edit: 'Tahrir qilish',
  delete: 'O\'chirish',
  save: 'Saqlash',
  cancel: 'Bekor qilish',
  search: 'Qidirish',
  filter: 'Saralash',
  
  // Landing
  title: 'Servis bizneslar uchun aqlli boshqaruv tizimi',
  subtitle: 'Buyurtmalar, mijozlar va jarayonlarni bitta joyda boshqaring',
  getStarted: 'Boshlash',
  
  // Problems
  ordersLost: 'Buyurtmalar yo\'qoladi',
  lateResponse: 'Kech javob',
  noControl: 'Boshqaruvning yo\'qligi',
  moneyIssues: 'Pul bilan muammolar',
  
  // Solutions
  allInOne: 'Hamma bir joyda',
  realTime: 'Real vaqtda yangilanish',
  automation: 'Avtomatik boshqaruv',
  analytics: 'Batafsil tahlil',
};

export const getStatusColor = (status) => {
  const colors = {
    pending: 'bg-yellow-500/20 text-yellow-300',
    active: 'bg-blue-500/20 text-blue-300',
    done: 'bg-green-500/20 text-green-300',
  };
  return colors[status] || colors.pending;
};

export const getStatusBgColor = (status) => {
  const colors = {
    pending: 'bg-yellow-500',
    active: 'bg-blue-500',
    done: 'bg-green-500',
  };
  return colors[status] || colors.pending;
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('uz-UZ', {
    style: 'currency',
    currency: 'UZS',
    minimumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (date) => {
  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};
