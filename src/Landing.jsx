import { Link } from 'react-router-dom'
import {
  Building2, Wrench, ShoppingBag, Sparkles, ArrowRight,
  Bot, MapPin, ShieldCheck, TrendingDown, Timer, Wallet, TrendingUp,
} from 'lucide-react'

const roles = [
  {
    to: '/owner',
    title: 'Owner',
    role: 'Rahbar / Brigadir',
    desc: 'Web boshqaruv paneli — buyurtmalar, ustalar, moliya va real vaqtli AI tahlil.',
    icon: Building2,
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    to: '/usta',
    title: 'Usta',
    role: 'Texnik xodim',
    desc: 'Vazifalarni qabul qilish, xarita-navigatsiya, ish jarayoni va daromad nazorati.',
    icon: Wrench,
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    to: '/mijoz',
    title: 'Mijoz',
    role: 'Xizmat oluvchi',
    desc: 'Buyurtma berish, jonli kuzatuv, to‘lov va xizmatni baholash — bitta ilovada.',
    icon: ShoppingBag,
    gradient: 'from-violet-500 to-purple-600',
  },
]

const highlights = [
  { icon: Bot, text: 'AI dispatcher' },
  { icon: MapPin, text: 'Jonli kuzatuv' },
  { icon: ShieldCheck, text: 'Ishonchli to‘lov' },
]

const benefits = [
  { icon: TrendingDown, title: 'Kamroq yo‘qotish', text: 'Buyurtmalar yo‘qolmaydi, javob vaqti qisqaradi', color: 'text-emerald-600 bg-emerald-50' },
  { icon: Timer, title: 'Vaqt tejaladi', text: 'Ustalar samarali taqsimlanadi', color: 'text-blue-600 bg-blue-50' },
  { icon: Wallet, title: 'Pul nazorati', text: 'Har bir to‘lov qayd etiladi, daromad shaffof', color: 'text-amber-600 bg-amber-50' },
  { icon: TrendingUp, title: 'O‘sish uchun tartib', text: 'Tizimli biznes kengayishga tayyor', color: 'text-violet-600 bg-violet-50' },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-400 text-lg font-bold text-white">U</div>
            <span className="text-lg font-bold">UstaFlow</span>
          </div>
          <a href="#rollar" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Demoni ochish</a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-[#f5f7fb]">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-blue-600 shadow-sm">
            <Sparkles size={12} /> AI-Powered Platform
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Servis biznesni <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">AI bilan</span> boshqaruvchi yagona tizim
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">
            Buyurtmalarni qabul qilish, ustalarga taqsimlash, jarayonni nazorat qilish va to‘lovlarni
            sun‘iy intellekt yordamida avtomatlashtiramiz. Demoni ko‘rish uchun rolni tanlang.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {highlights.map((h) => (
              <span key={h.text} className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600">
                <h.icon size={14} className="text-emerald-500" /> {h.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Role cards */}
      <section id="rollar" className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold">Rolni tanlang</h2>
          <p className="mt-1 text-slate-500">Har bir rol uchun alohida professional panel.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {roles.map((r) => {
            const Icon = r.icon
            return (
              <Link
                key={r.to}
                to={r.to}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${r.gradient} shadow-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-lg font-bold">{r.title}</p>
                  <span className="text-xs text-slate-400">· {r.role}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{r.desc}</p>
                <span className="mt-3 flex items-center gap-1 text-sm font-medium text-blue-600 group-hover:gap-2">
                  Panelni ochish <ArrowRight size={15} className="transition-all" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Benefits */}
      <section className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold">UstaFlow bilan nima o‘zgaradi?</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => {
              const Icon = b.icon
              return (
                <div key={b.title} className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6">
                  <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${b.color}`}>
                    <Icon size={24} />
                  </div>
                  <p className="font-semibold">{b.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{b.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-400 text-sm font-bold text-white">U</div>
            <span className="font-bold">UstaFlow</span>
            <span className="text-sm text-slate-500">— AI boshqaruv platformasi</span>
          </div>
          <div className="flex items-center gap-5 text-sm text-slate-500">
            <Link to="/owner" className="hover:text-blue-600">Owner</Link>
            <Link to="/usta" className="hover:text-blue-600">Usta</Link>
            <Link to="/mijoz" className="hover:text-blue-600">Mijoz</Link>
          </div>
          <p className="text-xs text-slate-400">© 2026 UstaFlow</p>
        </div>
      </footer>
    </div>
  )
}
