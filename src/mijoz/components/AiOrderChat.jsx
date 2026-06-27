import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bot, Send, Navigation, Loader2, User, Sparkles, CheckCircle2, X } from 'lucide-react'
import { api } from '../../api'

// Xizmatni matndan aniqlash uchun kalit so'zlar (backend ishlamasa, fallback)
const KEYWORDS = [
  { id: 3, words: ['kran', 'suv', 'oq', 'quvur', 'truba', 'santex', 'vanna', 'unitaz', 'smesitel', 'oqyap', 'oqib'] },
  { id: 2, words: ['elektr', 'svet', 'rozetka', 'lampa', 'simyog', 'provod', 'yorug', 'avtomat', 'tok', 'yonmay'] },
  { id: 4, words: ['konditsioner', 'sovuq', 'issiq', 'freon', 'konditsa', 'split', 'sovutmay'] },
  { id: 1, words: ['tozala', 'cleaning', 'upa', 'chang', 'yuvish', 'tozalik'] },
  { id: 5, words: ['avto', 'mashina', 'dvigatel', 'moy', 'dvigatil', 'rul', 'tormoz'] },
  { id: 6, words: ['mebel', 'shkaf', 'yig', 'stol', 'divan', 'montaj', "yig'"] },
]

function detectService(text, services) {
  const t = text.toLowerCase()
  for (const k of KEYWORDS) {
    if (k.words.some((w) => t.includes(w))) return services.find((s) => s.id === k.id)
  }
  return null
}

// Backend xizmat kategoriyasi (id) -> frontend xizmat nomidagi kalit so'z
const BACKEND_CAT = { 1: 'santexnika', 2: 'elektr', 3: 'konditsioner', 4: 'tozalash', 5: 'avto', 6: 'mebel' }

function matchByBackend(res, services) {
  if (!res || !res.xizmat_id) return null
  const kw = BACKEND_CAT[res.xizmat_id]
  if (!kw) return null
  return services.find((s) => s.name.toLowerCase().includes(kw)) || null
}

function uzs(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm"
}

export default function AiOrderChat({ services, onConfirm, onCancel }) {
  const [messages, setMessages] = useState([
    { from: 'ai', text: "Salom! Men UstaFlow AI yordamchisiman 🤖 Qanday yordam kerak? Muammoni o'z so'zlaringiz bilan yozing — masalan: «kran oqyapti» yoki «svetim yo'q»." },
  ])
  const [input, setInput] = useState('')
  const [stage, setStage] = useState('ask') // ask | loc | confirm
  const [service, setService] = useState(null)
  const [address, setAddress] = useState('')
  const [coords, setCoords] = useState(null)
  const [locating, setLocating] = useState(false)
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  function pushAi(text, delay = 700) {
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, { from: 'ai', text }])
    }, delay)
  }

  function chooseService(svc) {
    setService(svc)
    setMessages((m) => [...m, { from: 'user', text: svc.name }])
    pushAi(`Tushundim — bu «${svc.name}» (${svc.usta.specialty}). Endi manzilingizni yuboring: GPS tugmasini bosing yoki yozing.`)
    setStage('loc')
  }

  async function handleSend() {
    const text = input.trim()
    if (!text) return
    setMessages((m) => [...m, { from: 'user', text }])
    setInput('')

    if (stage === 'ask') {
      setTyping(true)
      let svc = null
      try {
        // Backend AI (neyron + LLM) — ma'no bo'yicha aniqlaydi
        const res = await api.aiParse(text)
        svc = matchByBackend(res, services)
      } catch {
        svc = null
      }
      // Backend ishlamasa yoki topmasa — lokal kalit so'z
      if (!svc) svc = detectService(text, services)
      setTyping(false)

      if (svc) {
        setService(svc)
        pushAi(`Tushundim — bu «${svc.name}» bo'lsa kerak (${svc.usta.specialty}). To'g'rimi? Endi manzilingizni yuboring — GPS tugmasi yoki yozib.`)
        setStage('loc')
      } else {
        pushAi("Muammoni aniq tushunolmadim. Quyidagi xizmatlardan birini tanlang yoki boshqacharoq yozing 👇")
      }
    } else if (stage === 'loc') {
      setAddress(text)
      recommend(text)
    }
  }

  function shareLocation() {
    if (!navigator.geolocation) { alert("Brauzer geolokatsiyani qo'llab-quvvatlamaydi"); return }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const c = { lat: pos.coords.latitude, lng: pos.coords.longitude }
        setCoords(c)
        const addr = `📍 Joriy joylashuv: ${c.lat.toFixed(5)}, ${c.lng.toFixed(5)}`
        setAddress(addr)
        setLocating(false)
        setMessages((m) => [...m, { from: 'user', text: addr }])
        recommend(addr)
      },
      () => { setLocating(false); alert("Joylashuvni aniqlab bo'lmadi. Manzilni yozing.") },
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }

  function recommend(addr) {
    const u = service.usta
    pushAi(`Ajoyib! Manzil: ${addr}. AI dispatcher tahlil qildi va eng mos ustani topdi:`)
    setTimeout(() => {
      setStage('confirm')
    }, 750)
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col" style={{ height: 'calc(100vh - 140px)', minHeight: 520 }}>
      <div className="flex items-center justify-between rounded-t-2xl border border-slate-300 bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 text-white">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20"><Bot size={20} /></div>
          <div>
            <p className="font-semibold leading-tight">AI buyurtma yordamchisi</p>
            <p className="text-xs text-blue-100">Sizga eng mos ustani topadi</p>
          </div>
        </div>
        <button onClick={onCancel} className="rounded-lg p-1.5 hover:bg-white/15"><X size={18} /></button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto border-x border-slate-300 bg-slate-50 p-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${m.from === 'user' ? 'bg-slate-700' : 'bg-gradient-to-br from-blue-600 to-indigo-600'}`}>
              {m.from === 'user' ? <User size={16} className="text-white" /> : <Bot size={16} className="text-white" />}
            </div>
            <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${m.from === 'user' ? 'bg-blue-600 text-white' : 'border border-slate-300 bg-white text-slate-900'}`}>
              {m.text}
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600"><Bot size={16} className="text-white" /></div>
            <div className="rounded-2xl border border-slate-300 bg-white px-4 py-3">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.span key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }} className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Xizmat tanlash tugmalari (aniqlanmaganda) */}
        {stage === 'ask' && !typing && messages.length > 1 && (
          <div className="flex flex-wrap gap-2 pl-10">
            {services.map((s) => (
              <button key={s.id} onClick={() => chooseService(s)} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:border-blue-400 hover:bg-blue-50">
                {s.icon} {s.name}
              </button>
            ))}
          </div>
        )}

        {/* Tavsiya etilgan usta + tasdiqlash */}
        {stage === 'confirm' && service && !typing && (
          <div className="ml-10 rounded-2xl border border-slate-300 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/80?img=12" alt="" className="h-12 w-12 rounded-full object-cover" />
              <div className="flex-1">
                <p className="font-semibold text-slate-900">{service.usta.name}</p>
                <p className="text-xs text-slate-600">{service.usta.specialty} · ⭐ 4.9 · 127 ish</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">Eng mos</span>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm">
              <span className="text-slate-600">AI narx tavsiyasi</span>
              <span className="font-semibold text-slate-900">{uzs(service.price)}</span>
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={() => onConfirm(service, address, coords)} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-green-600 py-2.5 font-semibold text-white hover:from-green-600 hover:to-green-700">
                <CheckCircle2 size={17} /> Ha, ustani chaqir
              </button>
              <button onClick={() => { setStage('ask'); pushAi('Yaxshi, boshqa xizmat kerakmi? Muammoni yozing.') }} className="rounded-xl border border-slate-300 px-4 font-medium text-slate-700 hover:bg-slate-50">
                Yo&apos;q
              </button>
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="rounded-b-2xl border border-slate-300 bg-white p-3">
        {stage === 'loc' && (
          <button onClick={shareLocation} disabled={locating} className="mb-2 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-blue-600 bg-blue-50 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-60">
            {locating ? <Loader2 size={16} className="animate-spin" /> : <Navigation size={16} />}
            {locating ? 'Aniqlanmoqda...' : 'Joriy joylashuvni yuborish (GPS)'}
          </button>
        )}
        <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={stage === 'confirm'}
            placeholder={stage === 'loc' ? 'Manzilni yozing...' : stage === 'confirm' ? 'Tasdiqlang yoki bekor qiling' : 'Muammoni yozing...'}
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 disabled:bg-slate-50"
          />
          <button onClick={handleSend} disabled={stage === 'confirm'} className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50">
            <Send size={17} />
          </button>
        </div>
      </div>
    </div>
  )
}
