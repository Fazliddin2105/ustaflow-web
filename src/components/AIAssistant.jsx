import React, { useState, useRef, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Bot, X, Send, Sparkles } from 'lucide-react'
import { api } from '../api'

// Fallback (backend ishlamaganda) — oddiy qoidaviy javob
function aiReply(text) {
  const s = text.toLowerCase()
  if (s.includes('salom') || s.includes('assalom'))
    return "Assalomu alaykum! Men UstaFlow AI yordamchisiman. Buyurtma, usta, narx yoki to'lov bo'yicha savol bering."
  if (s.includes('narx') || s.includes('qancha') || s.includes('pul'))
    return "AI narx tavsiyasi o'xshash buyurtmalar asosida ishlaydi. Masalan: santexnika 80–350 ming so'm, elektrika 70–300 ming so'm. Aniq narxni usta ish ko'lamiga qarab belgilaydi."
  if (s.includes('usta') || s.includes('dispatcher') || s.includes('tanla'))
    return "AI dispatcher eng yaqin, eng yuqori reytingli va bo'sh ustani avtomatik tanlaydi (masofa + reyting + bandlik). Shoshilinch buyurtma 1–2 daqiqada tayinlanadi."
  if (s.includes('buyurtma') || s.includes('chaqir') || s.includes('zakaz'))
    return "Buyurtma berish: xizmatni tanlang → manzilni kiriting → 'Ustani hozir chaqirish' yoki 'Rejalashtirish' → tasdiqlang. So'ng AI ustani tanlaydi va siz uni real vaqtda kuzatasiz."
  if (s.includes("to'lov") || s.includes('tolov') || s.includes('karta') || s.includes('naqd'))
    return "To'lov naqd yoki karta orqali. Ish yakunlangach AI xarajat tahlilini ko'rsatadi va elektron chek tayyorlanadi."
  if (s.includes('kuzat') || s.includes('qayer') || s.includes('tracking'))
    return "Usta yo'lga chiqqach, uni xaritada real vaqtda kuzatasiz: yetib kelish vaqti (ETA), joylashuvi va ish bosqichlari avtomatik yangilanadi."
  if (s.includes('rahmat') || s.includes('raxmat'))
    return "Arzimaydi! Yana savolingiz bo'lsa, bemalol yozing. 😊"
  return "Men UstaFlow AI yordamchisiman. Buyurtma berish, usta tanlash, narx, to'lov yoki kuzatuv bo'yicha yordam bera olaman. Savolingizni aniqroq yozing."
}

const SUGGESTIONS_OWNER = ['Bu oy qancha daromad qildik?', 'Qaysi usta eng samarali?', 'Daromadni qanday oshiraman?']
const SUGGESTIONS_MIJOZ = ['Kranim oqyapti, usta kerak', 'Konditsioner sovutmayapti', 'Rozetkada tok yo\'q']

const GREETING_OWNER = "Assalomu alaykum! Men UstaFlow AI biznes maslahatchiman. Daromad, ustalar yoki buyurtmalar haqida so'rang."
const GREETING_MIJOZ = "Assalomu alaykum! Men UstaFlow AI yordamchingizman. Muammoingizni yozing — mos ustani o'zim tanlab, buyurtma qilib beraman."

export default function AIAssistant() {
  const loc = useLocation()
  const isMijoz = loc.pathname.startsWith('/mijoz')
  const role = isMijoz ? 'mijoz' : 'owner'
  const SUGGESTIONS = isMijoz ? SUGGESTIONS_MIJOZ : SUGGESTIONS_OWNER

  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ role: 'ai', text: isMijoz ? GREETING_MIJOZ : GREETING_OWNER }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const endRef = useRef(null)

  // Rol o'zgarganda (boshqa panelga o'tishda) suhbatni qaytadan boshlash
  useEffect(() => {
    setMsgs([{ role: 'ai', text: isMijoz ? GREETING_MIJOZ : GREETING_OWNER }])
    setOrderPlaced(false)
  }, [isMijoz])

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, open, typing])

  async function send(text) {
    const t = (text ?? input).trim()
    if (!t || typing) return
    const history = [...msgs, { role: 'user', text: t }]
    setMsgs(history)
    setInput('')
    setTyping(true)
    try {
      // Backend generativ AI (g4f LLM) — rolga qarab biznes yoki mijoz yordamchisi
      const payload = history.map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }))
      const res = await api.aiChat(payload, role, orderPlaced)
      setMsgs((m) => [...m, { role: 'ai', text: res.reply, order: res.order }])
      // AI mustaqil buyurtma joylashtirgan bo'lsa — qayta joylashtirmaslik uchun belgilaymiz
      if (res.order) setOrderPlaced(true)
    } catch {
      // Backend ishlamasa — lokal qoidaviy javob
      setMsgs((m) => [...m, { role: 'ai', text: aiReply(t) }])
    } finally {
      setTyping(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[9999]">
      {open && (
        <div className="mb-3 flex h-[460px] w-[340px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot size={18} />
              <div className="leading-tight">
                <p className="text-sm font-semibold">{isMijoz ? 'AI Yordamchi' : 'AI Biznes Maslahatchi'}</p>
                <p className="text-[10px] text-blue-100">Onlayn · 24/7</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white"><X size={18} /></button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm leading-snug ${
                  m.role === 'user' ? 'bg-blue-600 text-white'
                    : m.order ? 'border border-emerald-300 bg-emerald-50 text-slate-800'
                    : 'border border-slate-200 bg-white text-slate-700'
                }`}>{m.text}</div>
              </div>
            ))}
            {msgs.length <= 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs text-blue-600 hover:bg-blue-50">{s}</button>
                ))}
              </div>
            )}
            {typing && (
              <div className="flex justify-start">
                <div className="flex gap-1 rounded-2xl border border-slate-200 bg-white px-3 py-2.5">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="flex items-center gap-2 border-t border-slate-200 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Savolingizni yozing..."
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500"
            />
            <button onClick={() => send()} className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white hover:bg-blue-700">
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      <button onClick={() => setOpen((v) => !v)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg transition-transform hover:scale-105">
        {open ? <X size={24} /> : <Bot size={24} />}
        {!open && <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400"><Sparkles size={9} className="text-white" /></span>}
      </button>
    </div>
  )
}
