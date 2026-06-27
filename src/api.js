// UstaFlow backend API klienti (FastAPI + g4f LLM)
const BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

async function post(path, body) {
  const res = await fetch(BASE + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error('API ' + res.status)
  return res.json()
}

async function get(path) {
  const res = await fetch(BASE + path)
  if (!res.ok) throw new Error('API ' + res.status)
  return res.json()
}

async function upload(path, file, params = {}) {
  const qs = new URLSearchParams(params).toString()
  const fd = new FormData()
  fd.append('file', file)
  const res = await fetch(BASE + path + (qs ? '?' + qs : ''), { method: 'POST', body: fd })
  if (!res.ok) throw new Error('Upload ' + res.status)
  return res.json()
}

export const api = {
  base: BASE,
  // Generativ AI suhbat — g4f LLM. role: owner|mijoz, orderPlaced: buyurtma joylashtirilganmi
  aiChat: (messages, role = 'owner', orderPlaced = false) =>
    post('/api/ai/chat', { messages, role, order_placed: orderPlaced }),
  // Matndan xizmat turini aniqlash (mijoz buyurtma)
  aiParse: (text) => post('/api/ai/parse', { text }),
  // Owner AI tavsiyalar + moliyaviy maslahat
  aiInsights: () => get('/api/ai/insights'),
  aiStatus: () => get('/api/ai/status'),
  // Buyurtmalar (SQLite baza)
  listOrders: (q = {}) => get('/api/orders' + (Object.keys(q).length ? '?' + new URLSearchParams(q) : '')),
  createOrder: (body) => post('/api/orders', body),
  reviewOrder: (body) => post('/api/orders/review', body),
  uploadMedia: (file, orderId) => upload('/api/orders/upload', file, orderId ? { order_id: orderId } : {}),
}

export default api
