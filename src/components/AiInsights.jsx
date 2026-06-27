import React, { useEffect, useState } from 'react'
import { Sparkles, TrendingUp, Users, MapPin, Star, BrainCircuit, Bot, Lightbulb, ShieldCheck, MessageSquare, AlertTriangle, Clock } from 'lucide-react'
import { api } from '../api'

// Backend card.id -> ikona va rang
const CARD_STYLE = {
  talab: { icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50' },
  bandlik: { icon: Users, color: 'text-blue-600 bg-blue-50' },
  javob: { icon: Clock, color: 'text-violet-600 bg-violet-50' },
  prognoz: { icon: BrainCircuit, color: 'text-sky-600 bg-sky-50' },
  xavf: { icon: AlertTriangle, color: 'text-amber-600 bg-amber-50' },
}

const tavsiyalar = [
  { icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50', title: 'Daromad prognozi', text: 'Kelgusi 7 kunda daromad +18% oshishi kutilmoqda. Eng yuqori o‘sish santexnika yo‘nalishida.' },
  { icon: Users, color: 'text-blue-600 bg-blue-50', title: 'Usta yuklamasi', text: 'Sardor bandligi 92%. Yangi buyurtmalarni Eldorga taqsimlash samaradorlikni oshiradi.', progress: 92 },
  { icon: MapPin, color: 'text-violet-600 bg-violet-50', title: 'Hudud tavsiyasi', text: 'Sergeli va Yakkasaroyda konditsioner xizmatiga talab yuqori — qo‘shimcha usta jalb qiling.' },
  { icon: Star, color: 'text-amber-600 bg-amber-50', title: 'Mijoz qoniqishi', text: '3 ta salbiy fikr aniqlandi. AI avtomatik follow-up yuborishni tavsiya qiladi.' },
]

const features = [
  { icon: BrainCircuit, title: 'AI Bashorat', text: 'Talab va daromadni bashorat qiladi', g: 'from-violet-500 to-purple-600' },
  { icon: Bot, title: 'AI Avtomatlashtirish', text: 'Jarayonlarni avtomatik boshqaradi', g: 'from-blue-500 to-blue-700' },
  { icon: Lightbulb, title: 'AI Tavsiyalar', text: 'Eng yaxshi qarorlarni taklif qiladi', g: 'from-emerald-400 to-green-600' },
  { icon: ShieldCheck, title: 'AI Xavfni aniqlash', text: 'Xavf va muammolarni oldindan ko‘radi', g: 'from-sky-500 to-cyan-600' },
  { icon: MessageSquare, title: 'AI Chatbot', text: '24/7 savollarga tez javob beradi', g: 'from-pink-500 to-rose-600' },
]

export default function AiInsights() {
  const [cards, setCards] = useState(null)
  const [maslahat, setMaslahat] = useState('')

  useEffect(() => {
    let alive = true
    api.aiInsights()
      .then((data) => {
        if (!alive) return
        setCards(data.cards || null)
        setMaslahat(data.maslahat || '')
      })
      .catch(() => {}) // backend ishlamasa — statik tavsiyalar
    return () => { alive = false }
  }, [])

  // Backend kelsa — real kartalar, aks holda statik
  const items = cards
    ? cards.map((c) => ({
        icon: (CARD_STYLE[c.id] || CARD_STYLE.prognoz).icon,
        color: (CARD_STYLE[c.id] || CARD_STYLE.prognoz).color,
        title: c.title,
        text: c.detail,
        value: c.value,
      }))
    : tavsiyalar

  return (
    <div className="mt-6 space-y-6">
      {/* AI Tavsiyalar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-1 flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-white">
            <Sparkles size={13} />
          </div>
          <h3 className="text-base font-semibold text-slate-900">AI Tavsiyalar</h3>
          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-blue-600">
            {cards ? 'Jonli' : 'Beta'}
          </span>
        </div>
        <p className="mb-4 text-xs text-slate-500">Real vaqtda AI tahlili asosida{cards ? ' · backend g4f LLM' : ' · #15 muammoga yechim'}</p>
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((t) => {
            const Icon = t.icon
            return (
              <div key={t.title} className="flex gap-3">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${t.color}`}>
                  <Icon size={17} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-slate-900">{t.title}</p>
                    {t.value && <span className="text-sm font-bold text-slate-900">{t.value}</span>}
                  </div>
                  <p className="mt-0.5 text-xs leading-snug text-slate-500">{t.text}</p>
                  {t.progress && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-1.5 flex-1 rounded-full bg-slate-100">
                        <div className="h-1.5 rounded-full bg-blue-600" style={{ width: `${t.progress}%` }} />
                      </div>
                      <span className="text-xs font-semibold text-blue-600">{t.progress}%</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        {maslahat && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50/60 p-3 text-sm text-blue-900">
            <Lightbulb size={16} className="mt-0.5 shrink-0 text-blue-500" />
            <span><b>AI maslahat:</b> {maslahat}</span>
          </div>
        )}
      </div>

      {/* AI imkoniyatlari */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <Sparkles size={16} className="text-blue-600" />
          <h3 className="text-sm font-semibold text-slate-900">AI imkoniyatlari</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition-shadow hover:shadow-md">
                <div className={`mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${f.g} shadow`}>
                  <Icon size={20} className="text-white" />
                </div>
                <p className="text-sm font-semibold text-slate-900">{f.title}</p>
                <p className="mt-1 text-xs leading-snug text-slate-500">{f.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
