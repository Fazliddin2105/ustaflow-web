import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { Home } from 'lucide-react'
import OwnerApp from './App.jsx'
import UstaApp from './usta/App.tsx'
import MijozApp from './mijoz/App.jsx'
import Landing from './Landing.jsx'
import AIAssistant from './components/AIAssistant.jsx'

function Overlays() {
  const loc = useLocation()
  if (loc.pathname === '/') return null
  return (
    <>
      <Link
        to="/"
        className="fixed bottom-5 left-5 z-[9999] flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-colors hover:bg-slate-800"
      >
        <Home size={16} /> Asosiy sahifa
      </Link>
      <AIAssistant />
    </>
  )
}

export default function Root() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/owner/*" element={<OwnerApp />} />
        <Route path="/usta/*" element={<UstaApp />} />
        <Route path="/mijoz/*" element={<MijozApp />} />
      </Routes>
      <Overlays />
    </>
  )
}
