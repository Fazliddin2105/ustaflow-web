// Theme and color constants
export const theme = {
  colors: {
    primary: {
      light: '#3b82f6',
      dark: '#2563eb'
    },
    secondary: {
      light: '#10b981',
      dark: '#059669'
    },
    accent: {
      light: '#f59e0b',
      dark: '#d97706'
    },
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6'
  },
  gradients: {
    primary: 'from-blue-400 to-blue-600',
    success: 'from-green-400 to-green-600',
    warning: 'from-yellow-400 to-yellow-600',
    danger: 'from-red-400 to-red-600',
    purple: 'from-purple-400 to-purple-600',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
  },
  transitions: {
    fast: '150ms ease-in-out',
    base: '300ms ease-in-out',
    slow: '500ms ease-in-out',
  }
}

export const servicePrices = {
  'Uy tozalash': 150000,
  "Elektr ta'mirlash": 280000,
  "Suvning ta'mirlash": 200000,
  'Bo\'yash ishi': 350000,
  'Panjara ta\'mirlash': 120000,
  'Foyni bezatish': 400000,
  'Gaz jihozi xizmat': 100000,
  "Konditsioner o'rnatish": 600000
}

export const statusColors = {
  kutilyapti: {
    bg: 'from-yellow-500 to-yellow-600',
    text: 'text-yellow-400',
    light: 'text-yellow-600',
    badge: 'bg-yellow-100'
  },
  yolda: {
    bg: 'from-purple-500 to-purple-600',
    text: 'text-purple-400',
    light: 'text-purple-600',
    badge: 'bg-purple-100'
  },
  bajarilmoqda: {
    bg: 'from-blue-500 to-blue-600',
    text: 'text-blue-400',
    light: 'text-blue-600',
    badge: 'bg-blue-100'
  },
  tugallandi: {
    bg: 'from-green-500 to-green-600',
    text: 'text-green-400',
    light: 'text-green-600',
    badge: 'bg-green-100'
  }
}

export const animationVariants = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  },
  slideIn: {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
  }
}

export const uiConfig = {
  sidebarWidth: 256, // px
  headerHeight: 80, // px
  mainPadding: 32, // px
  borderRadius: 'rounded-xl',
  transitionDuration: 300, // ms
}

export const mapConfig = {
  defaultCenter: [41.2995, 69.2401], // Tashkent
  defaultZoom: 15,
  tileLayerDark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  tileLayerLight: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
}

export const pageConfig = {
  home: { title: 'Bosh Sahifa', icon: 'home' },
  'new-order': { title: 'Yangi Buyurtma', icon: 'plus' },
  'my-orders': { title: 'Mening Buyurtmalarim', icon: 'package' },
  services: { title: 'Xizmatlar Katalogi', icon: 'grid' },
  'live-tracking': { title: 'Live Tracking', icon: 'map' },
  payments: { title: "To'lovlarim", icon: 'credit-card' },
  settings: { title: 'Sozlamalar', icon: 'settings' }
}
