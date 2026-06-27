import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight, MapPin, Calendar, Clock, MessageSquare, Zap,
  Phone, Star, CheckCircle2, Loader2, Navigation, Wrench, X, Sparkles, ImagePlus, Send,
} from 'lucide-react'
import { useAppStore } from '../store'
import MapComponent from '../components/MapComponent'
import AiOrderChat from '../components/AiOrderChat'
import { api } from '../../api'

// Guliston markazi (mijoz manzili)
const CUSTOMER = { lat: 40.4897, lng: 68.7842 }

const SERVICES = [
  { id: 1, name: 'Uy tozalash', icon: '🧹', price: 150000, usta: { name: 'Madina Yusupova', specialty: 'Tozalash xizmati' } },
  { id: 2, name: "Elektr ta'mirlash", icon: '⚡', price: 280000, usta: { name: 'Asad Hodorov', specialty: 'Elektrik' } },
  { id: 3, name: "Santexnika ta'mirlash", icon: '🔧', price: 200000, usta: { name: 'Eldor Ramazonov', specialty: 'Santexnik' } },
  { id: 4, name: "Konditsioner xizmati", icon: '❄️', price: 350000, usta: { name: 'Baxtiyor Tohirov', specialty: 'Konditsioner' } },
  { id: 5, name: "Avto-servis", icon: '🚗', price: 320000, usta: { name: 'Donisbek Toirov', specialty: 'Avto-usta' } },
  { id: 6, name: "Mebel yig'ish", icon: '🛋️', price: 180000, usta: { name: 'Sardor Aliyev', specialty: 'Montajchi' } },
]

const STEPS = [
  { key: 'placed', label: 'Buyurtma berildi' },
  { key: 'assigned', label: 'Usta tanlandi' },
  { key: 'enroute', label: "Usta yo'lga chiqdi" },
  { key: 'arrived', label: 'Usta yetib keldi' },
  { key: 'working', label: 'Ish jarayonida' },
  { key: 'done', label: 'Yakunlandi' },
]

function uzs(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm"
}

export default function NewOrderPage() {
  const { setCurrentPage } = useAppStore()
  // phase: form | searching | live
  const [phase, setPhase] = useState('form')
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ service: null, address: '', when: 'now', date: '', time: '', notes: '' })

  // live tracking
  const [stepIdx, setStepIdx] = useState(0) // index into STEPS
  const [worker, setWorker] = useState({ lat: 40.5060, lng: 68.7700 })
  const [eta, setEta] = useState(9)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [photos, setPhotos] = useState([])
  const [reviewSent, setReviewSent] = useState(false)
  const [locating, setLocating] = useState(false)
  const [orderId, setOrderId] = useState(null)   // backend buyurtma id (baza)
  const timers = useRef([])

  function shareLocation() {
    if (!navigator.geolocation) {
      alert("Brauzer geolokatsiyani qo'llab-quvvatlamaydi")
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords
        setForm((f) => ({
          ...f,
          address: `📍 Joriy joylashuv: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
          lat: latitude,
          lng: longitude,
        }))
        setLocating(false)
      },
      () => {
        setLocating(false)
        alert("Joylashuvni aniqlab bo'lmadi. Brauzerda ruxsat bering yoki manzilni qo'lda kiriting.")
      },
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }

  function addPhotos(files) {
    const items = Array.from(files).slice(0, 3 - photos.length).map((f) => ({ url: URL.createObjectURL(f), file: f }))
    setPhotos((p) => [...p, ...items].slice(0, 3))
  }

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const usta = form.service
    ? {
        ...form.service.usta,
        rating: 4.9,
        jobs: 127,
        img: 'https://i.pravatar.cc/120?img=12',
        phone: '+998 90 123 45 67',
      }
    : null

  function aiConfirm(svc, addr, c) {
    setForm((f) => ({ ...f, service: svc, address: addr, lat: c?.lat, lng: c?.lng, when: 'now' }))
    placeOrder()
  }

  async function createBackendOrder() {
    const f = form
    try {
      const res = await api.createOrder({
        mijoz_id: 'c1',
        xizmat_turi: f.service?.name,
        manzil: f.address || 'Guliston',
        lat: f.lat, lng: f.lng,
        shoshilinch: f.when === 'now',
        narx: f.service?.price,
      })
      setOrderId(res.id)   // bazadagi buyurtma — owner/usta ham ko'radi
    } catch {
      // backend ishlamasa — demo davom etadi
    }
  }

  function placeOrder() {
    createBackendOrder()
    setPhase('searching')
    const t = setTimeout(() => {
      setPhase('live')
      setStepIdx(1) // usta tanlandi
      // 1.5s keyin yo'lga chiqadi
      timers.current.push(setTimeout(() => setStepIdx(2), 1600))
      startMovement()
    }, 2600)
    timers.current.push(t)
  }

  function startMovement() {
    const start = { lat: 40.5060, lng: 68.7700 }
    const steps = 40
    let i = 0
    const id = setInterval(() => {
      i++
      const f = i / steps
      setWorker({
        lat: start.lat + (CUSTOMER.lat - start.lat) * f,
        lng: start.lng + (CUSTOMER.lng - start.lng) * f,
      })
      setEta(Math.max(0, Math.round(9 * (1 - f))))
      if (i >= steps) {
        clearInterval(id)
        setStepIdx(3) // yetib keldi
        timers.current.push(setTimeout(() => setStepIdx(4), 2000)) // ish jarayonida
      }
    }, 350)
    timers.current.push(id)
  }

  async function submitReview() {
    if (rating === 0) return
    try {
      // Rasmlarni bazaga yuklash (hammaga ko'rinadi)
      const urls = []
      for (const p of photos) {
        if (p.file && orderId) {
          const up = await api.uploadMedia(p.file, orderId)
          urls.push(up.url)
        }
      }
      if (orderId) {
        await api.reviewOrder({ order_id: orderId, reyting: rating, izoh: comment, rasmlar: urls })
      }
    } catch {
      // backend ishlamasa — baribir tasdiqlaymiz
    }
    setReviewSent(true)
  }

  function resetAll() {
    timers.current.forEach((t) => { clearTimeout(t); clearInterval(t) })
    timers.current = []
    setPhase('form'); setStep(1); setStepIdx(0); setRating(0)
    setComment(''); setPhotos([]); setReviewSent(false)
    setForm({ service: null, address: '', when: 'now', date: '', time: '', notes: '' })
    setWorker({ lat: 40.5060, lng: 68.7700 }); setEta(9)
  }

  // ====== AI BUYURTMA ======
  if (phase === 'ai') {
    return <AiOrderChat services={SERVICES} onCancel={() => setPhase('form')} onConfirm={aiConfirm} />
  }

  // ====== SEARCHING ======
  if (phase === 'searching') {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="rounded-2xl border border-slate-300 bg-white p-12 text-center shadow-sm">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600"
          >
            <Loader2 size={36} className="text-white" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900">AI dispatcher ustani tanlamoqda...</h2>
          <p className="mt-2 text-slate-700">
            Masofa, reyting va bandlikni tahlil qilib, eng mos ustani aniqlayapmiz.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                className="h-2.5 w-2.5 rounded-full bg-blue-500"
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  // ====== SHARH (mijoz ustaga baho beradi) ======
  if (phase === 'live' && stepIdx >= 5) {
    return (
      <div className="max-w-xl mx-auto">
        <div className="rounded-2xl border border-slate-300 bg-white p-7 shadow-sm">
          <div className="mb-5 text-center">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
              <CheckCircle2 size={30} className="text-emerald-500" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Buyurtma yakunlandi!</h2>
            <p className="text-sm text-slate-500">{form.service?.name} · {usta.name}</p>
          </div>

          {reviewSent ? (
            <div className="text-center">
              <p className="font-semibold text-slate-900">Sharhingiz uchun rahmat! 🙏</p>
              <p className="mt-1 flex items-center justify-center gap-1 text-xs text-blue-600">
                <Sparkles size={11} /> AI fikringizni tahlil qilib xizmat sifatini yaxshilaydi
              </p>
              <button onClick={() => { resetAll(); setCurrentPage('home') }} className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
                Bosh sahifaga qaytish
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <img src={usta.img} alt="" className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-slate-900">{usta.name}</p>
                  <p className="text-xs text-slate-500">{usta.specialty}</p>
                </div>
              </div>

              <p className="mt-5 text-center text-sm font-medium text-slate-700">Ustani baholang</p>
              <div className="mt-2 flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} onClick={() => setRating(n)} className="transition-transform hover:scale-110">
                    <Star size={34} className={n <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'} />
                  </button>
                ))}
              </div>

              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="3"
                placeholder="Fikr-mulohazangizni yozing (ixtiyoriy)..."
                className="mt-5 w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500"
              />

              {/* Rasm qoldirish */}
              <div className="mt-4">
                <p className="mb-2 text-sm font-medium text-slate-700">Rasm qo&apos;shish (ixtiyoriy)</p>
                <div className="flex gap-3">
                  {photos.map((p, i) => (
                    <div key={i} className="relative h-20 w-20 overflow-hidden rounded-xl border border-slate-300">
                      <img src={p.url} alt="" className="h-full w-full object-cover" />
                      <button onClick={() => setPhotos((p) => p.filter((_, j) => j !== i))} className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white">
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                  {photos.length < 3 && (
                    <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-slate-300 text-slate-400 hover:border-blue-400 hover:text-blue-500">
                      <ImagePlus size={22} />
                      <span className="text-[10px]">Rasm</span>
                      <input type="file" accept="image/*" multiple hidden onChange={(e) => e.target.files && addPhotos(e.target.files)} />
                    </label>
                  )}
                </div>
              </div>

              <button
                onClick={submitReview}
                disabled={rating === 0}
                className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white ${rating === 0 ? 'cursor-not-allowed bg-slate-300' : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'}`}
              >
                <Send size={17} /> Sharhni yuborish
              </button>
            </>
          )}
        </div>
      </div>
    )
  }

  // ====== LIVE TRACKING ======
  if (phase === 'live') {
    const current = STEPS[stepIdx]
    return (
      <div className="max-w-5xl mx-auto">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Buyurtma holati</h2>
            <p className="text-sm text-slate-700">{form.service?.name} · {form.address || 'Guliston'}</p>
          </div>
          <button onClick={resetAll} className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 hover:bg-gray-50">
            <X size={15} /> Yopish
          </button>
        </div>

        <div className="grid gap-5 lg:grid-cols-5">
          {/* Map */}
          <div className="lg:col-span-3">
            <div className="relative h-[420px] overflow-hidden rounded-2xl border border-slate-300 shadow-sm">
              <div className="pointer-events-none absolute left-3 top-3 z-[1000] flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-blue-700 shadow backdrop-blur">
                <Sparkles size={12} className="text-blue-500" /> AI real-time monitoring
              </div>
              <MapComponent customerLocation={CUSTOMER} workerLocation={worker} />
            </div>
          </div>

          {/* Status panel */}
          <div className="lg:col-span-2 space-y-5">
            {/* Usta card */}
            <div className="rounded-2xl border border-slate-300 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <img src={usta.img} alt="" className="h-14 w-14 rounded-full object-cover" />
                <div className="flex-1">
                  <p className="font-bold text-gray-900">{usta.name}</p>
                  <p className="text-xs text-slate-700">{usta.specialty}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-800">
                    <Star size={12} className="fill-amber-400 text-amber-400" /> {usta.rating} · {usta.jobs} ish
                  </p>
                </div>
                <a href={`tel:${usta.phone}`} className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white hover:bg-green-600">
                  <Phone size={17} />
                </a>
              </div>
              {stepIdx >= 2 && stepIdx < 3 && (
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700">
                  <Navigation size={15} /> Usta yo'lda — taxminan {eta} daqiqada yetib keladi
                </div>
              )}
              {stepIdx === 3 && (
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                  <MapPin size={15} /> Usta manzilingizga yetib keldi
                </div>
              )}
              {stepIdx === 4 && (
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-sm text-violet-700">
                  <Wrench size={15} /> Ish bajarilmoqda...
                </div>
              )}
            </div>

            {/* Timeline */}
            <div className="rounded-2xl border border-slate-300 bg-white p-5 shadow-sm">
              <p className="mb-3 text-sm font-semibold text-gray-900">Jarayon</p>
              <div className="space-y-3">
                {STEPS.map((s, i) => {
                  const done = i < stepIdx
                  const active = i === stepIdx
                  return (
                    <div key={s.key} className="flex items-center gap-3">
                      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        done ? 'bg-emerald-500 text-white' : active ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {done ? <CheckCircle2 size={15} /> : active ? <Loader2 size={14} className="animate-spin" /> : i + 1}
                      </div>
                      <span className={`text-sm ${done || active ? 'font-medium text-gray-900' : 'text-gray-400'}`}>{s.label}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Yakunlash */}
            {stepIdx >= 4 && (
              <button onClick={() => setStepIdx(5)} className="w-full rounded-xl bg-gradient-to-r from-green-500 to-green-600 py-3 font-semibold text-white hover:from-green-600 hover:to-green-700">
                Ishni qabul qilish va sharh qoldirish
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // ====== FORM ======
  const canNext =
    (step === 1 && form.service) ||
    (step === 2 && form.address.trim()) ||
    (step === 3 && (form.when === 'now' || (form.date && form.time))) ||
    step === 4

  return (
    <div className="max-w-3xl">
      {/* Progress */}
      <div className="mb-8 rounded-2xl border border-slate-300 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex flex-1 items-center last:flex-none">
              <div className={`flex h-11 w-11 items-center justify-center rounded-full font-bold ${
                s < step ? 'bg-emerald-500 text-white' : s === step ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'
              }`}>
                {s < step ? '✓' : s}
              </div>
              {s < 4 && <div className={`mx-2 h-1 flex-1 rounded ${s < step ? 'bg-emerald-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-slate-700">
          <span>Xizmat</span><span>Manzil</span><span>Vaqt</span><span>Tasdiqlash</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="s1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="rounded-2xl border border-slate-300 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Xizmatni tanlang</h2>
            <p className="mt-1 mb-4 text-slate-700">Qaysi xizmat kerak?</p>

            <button
              onClick={() => setPhase('ai')}
              className="mb-5 flex w-full items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-left text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
                <Sparkles size={20} />
              </div>
              <div className="flex-1">
                <p className="font-semibold">AI bilan buyurtma berish</p>
                <p className="text-xs text-blue-100">Muammoni yozing — AI o&apos;zi so&apos;rab, eng mos ustani topib chaqiradi</p>
              </div>
              <ChevronRight size={20} />
            </button>

            <div className="mb-4 flex items-center gap-3 text-xs text-slate-500">
              <span className="h-px flex-1 bg-slate-200" /> yoki qo&apos;lda tanlang <span className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <button key={s.id} onClick={() => setForm({ ...form, service: s })}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    form.service?.id === s.id ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-slate-300 bg-white hover:border-blue-300 hover:bg-blue-50/40'
                  }`}>
                  <div className="text-3xl">{s.icon}</div>
                  <p className="mt-2 font-semibold text-gray-900">{s.name}</p>
                  <p className="text-sm text-slate-700">{uzs(s.price)}</p>
                </button>
              ))}
            </div>
            {form.service && (
              <div className="mt-5 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800">
                <Sparkles size={16} className="mt-0.5 shrink-0 text-blue-500" />
                <span><b>AI tashxis:</b> «{form.service.name}» uchun {form.service.usta.specialty} kerak. AI narx tavsiyasi: {uzs(form.service.price)}. Tasdiqlasangiz, eng mos usta avtomatik tanlanadi.</span>
              </div>
            )}
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="s2" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="rounded-2xl border border-slate-300 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Manzilni kiriting</h2>
            <p className="mt-1 mb-6 text-slate-700">Xizmat ko'rsatiladigan joy</p>
            <div className="mb-4 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center">
              <MapPin size={40} className="mx-auto mb-2 text-blue-600" />
              <p className="font-semibold text-gray-900">Guliston shahri</p>
              <p className="text-sm text-slate-700">Aniq manzilni quyiga yozing</p>
            </div>
            <button
              onClick={shareLocation}
              disabled={locating}
              className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-blue-600 bg-blue-50 py-3 font-semibold text-blue-700 transition-colors hover:bg-blue-100 disabled:opacity-60"
            >
              {locating ? <Loader2 size={18} className="animate-spin" /> : <Navigation size={18} />}
              {locating ? 'Joylashuv aniqlanmoqda...' : 'Joriy joylashuvni yuborish (GPS)'}
            </button>
            <div className="mb-3 flex items-center gap-3 text-xs text-slate-500">
              <span className="h-px flex-1 bg-slate-200" /> yoki qo&apos;lda kiriting <span className="h-px flex-1 bg-slate-200" />
            </div>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Masalan: Guliston, 3-mavze, 12-uy"
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-500" />
            {form.lat && (
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                <MapPin size={15} /> Joylashuv aniqlandi va buyurtmaga biriktirildi
              </div>
            )}
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="s3" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="rounded-2xl border border-slate-300 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Qachon kerak?</h2>
            <p className="mt-1 mb-6 text-slate-700">Ustani hozir chaqiring yoki vaqtni rejalashtiring</p>
            <div className="mb-5 grid grid-cols-2 gap-3">
              <button onClick={() => setForm({ ...form, when: 'now' })}
                className={`rounded-xl border p-5 text-left transition-all ${form.when === 'now' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-slate-300 hover:border-blue-300'}`}>
                <Zap size={22} className="text-amber-500" />
                <p className="mt-2 font-semibold text-gray-900">Ustani hozir chaqirish</p>
                <p className="text-sm text-slate-700">Eng yaqin usta darhol yo'lga chiqadi</p>
              </button>
              <button onClick={() => setForm({ ...form, when: 'schedule' })}
                className={`rounded-xl border p-5 text-left transition-all ${form.when === 'schedule' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-slate-300 hover:border-blue-300'}`}>
                <Calendar size={22} className="text-blue-600" />
                <p className="mt-2 font-semibold text-gray-900">Rejalashtirish</p>
                <p className="text-sm text-slate-700">Qulay sana va vaqtni belgilang</p>
              </button>
            </div>

            {form.when === 'schedule' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-900"><Calendar size={15} className="mr-1 inline" />Sana</label>
                  <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-900"><Clock size={15} className="mr-1 inline" />Vaqt</label>
                  <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-500" />
                </div>
              </div>
            )}

            <div className="mt-5">
              <label className="mb-1 block text-sm font-medium text-slate-900"><MessageSquare size={15} className="mr-1 inline" />Izoh (ixtiyoriy)</label>
              <textarea rows="2" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Qo'shimcha ma'lumot..." className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-500" />
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div key="s4" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="rounded-2xl border border-slate-300 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Buyurtmani tasdiqlang</h2>
            <div className="mt-5 space-y-3">
              {[
                ['Xizmat', form.service?.name],
                ['Manzil', form.address],
                ['Qachon', form.when === 'now' ? 'Hoziroq' : `${form.date} ${form.time}`],
                ['AI narx tavsiyasi', uzs(form.service?.price || 0)],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
                  <span className="text-sm text-slate-700">{k}</span>
                  <span className="font-semibold text-gray-900">{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl border-l-4 border-emerald-500 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              ✓ Tasdiqlasangiz, AI eng mos ustani tanlaydi va u darhol yo'lga chiqadi.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav */}
      <div className="mt-7 flex gap-3">
        {step > 1 && (
          <button onClick={() => setStep(step - 1)} className="flex-1 rounded-xl border border-gray-300 bg-white py-3 font-semibold text-slate-900 hover:bg-gray-50">← Ortga</button>
        )}
        {step < 4 ? (
          <button onClick={() => canNext && setStep(step + 1)} disabled={!canNext}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white ${canNext ? 'bg-blue-600 hover:bg-blue-700' : 'cursor-not-allowed bg-gray-300'}`}>
            Davom etish <ChevronRight size={18} />
          </button>
        ) : (
          <button onClick={placeOrder} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-green-600 py-3 font-semibold text-white hover:from-green-600 hover:to-green-700">
            <Zap size={18} /> {form.when === 'now' ? 'Ustani chaqirish' : 'Buyurtma berish'}
          </button>
        )}
      </div>
    </div>
  )
}
