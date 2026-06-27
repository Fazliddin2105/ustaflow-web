// Currency formatting
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('uz-UZ', {
    style: 'currency',
    currency: 'UZS',
    minimumFractionDigits: 0,
  }).format(amount)
}

// Order status color
export const getStatusColor = (status) => {
  const colors = {
    'tugallandi': 'from-green-500 to-green-600',
    'bajarilmoqda': 'from-blue-500 to-blue-600',
    'yolda': 'from-purple-500 to-purple-600',
    'kutilyapti': 'from-yellow-500 to-yellow-600'
  }
  return colors[status] || colors['kutilyapti']
}

// Order status label
export const getStatusLabel = (status) => {
  const labels = {
    'tugallandi': { icon: '✓', text: 'Tugatildi' },
    'bajarilmoqda': { icon: '⚙', text: 'Bajarilmoqda' },
    'yolda': { icon: '🚗', text: "Yo'lda" },
    'kutilyapti': { icon: '⏳', text: 'Kutilyapti' }
  }
  return labels[status] || labels['kutilyapti']
}

// Distance formatter
export const formatDistance = (km) => {
  if (km < 1) return `${Math.round(km * 1000)} m`
  return `${km.toFixed(1)} km`
}

// Time formatter
export const formatTime = (date) => {
  return new Date(date).toLocaleDateString('uz-UZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
