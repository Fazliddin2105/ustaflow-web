import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from './store/authStore';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Notifications } from './components/Notifications';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { OrdersPage } from './components/OrdersPage';
import { WorkersPage } from './components/WorkersPage';
import { PaymentsPage } from './components/PaymentsPage';
import { AnalyticsPage } from './components/AnalyticsPage';
import { LiveMapView } from './components/LiveMapView';
import { InteractiveMap } from './components/InteractiveMap';
import { CustomerPanel } from './components/CustomerPanel';
import AiInsights from './components/AiInsights.jsx';
import './styles/globals.css';

const SectionPlaceholder = ({ title, description }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-500">{description}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Holat</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">Faol</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Jami elementlar</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">12</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Yangilanish</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">Real-vaqt</p>
        </div>
      </div>
    </div>
  );
};

function App() {
  const { currentUser, logout } = useAuthStore();
  const [showLanding, setShowLanding] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');

  const handleGetStarted = () => {
    setShowLanding(false);
  };

  const handleLogout = () => {
    logout();
    setShowLanding(true);
  };

  if (showLanding) {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  // Role-specific sidebar configuration
  const getSidebarItems = () => {
    if (currentUser?.role === 'owner') {
      return [
        { id: 'dashboard', label: 'Asosiy Panel' },
        { id: 'orders', label: 'Buyurtmalar' },
        { id: 'workers', label: 'Ustalar' },
        { id: 'customers', label: 'Mijozlar' },
        { id: 'finance', label: 'Moliya' },
        { id: 'messages', label: 'Xabar Berish' },
        { id: 'settings', label: 'Sozlamalar' },
      ];
    } else if (currentUser?.role === 'dispatcher') {
      return [
        { id: 'dashboard', label: 'Asosiy Panel' },
        { id: 'orders', label: 'Buyurtmalar' },
        { id: 'workers', label: 'Ustalar' },
        { id: 'customers', label: 'Mijozlar' },
        { id: 'messages', label: 'Xabar Berish' },
        { id: 'settings', label: 'Sozlamalar' },
      ];
    } else if (currentUser?.role === 'usta') {
      return [
        { id: 'orders', label: 'Mening buyurtmalarim' },
        { id: 'settings', label: 'Sozlamalar' },
      ];
    } else if (currentUser?.role === 'customer') {
      return [];
    }

    return [];
  };

  const getPageTitle = () => {
    const titles = {
      dashboard: 'Startup Dashboard',
      orders: 'Buyurtmalar',
      workers: 'Ustalar',
      customers: 'Mijozlar',
      finance: 'Moliya',
      messages: 'Xabar Berish',
      settings: 'Sozlamalar',
      map: 'Xarita',
      analytics: 'Tahlil',
      payments: 'Moliya',
      customer: 'Mijozlar',
    };

    return titles[activePage] || 'Startup Dashboard';
  };

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <><Dashboard /><AiInsights /></>;
      case 'orders':
        return <OrdersPage userRole={currentUser?.role} />;
      case 'workers':
        return <WorkersPage />;
      case 'finance':
      case 'payments':
        return <PaymentsPage />;
      case 'customers':
        return (
          <SectionPlaceholder
            title="Mijozlar"
            description="Mijozlar ro'yxati, kontaktlar va xizmat tarixini shu yerda ko'rasiz."
          />
        );
      case 'messages':
        return (
          <SectionPlaceholder
            title="Xabar Berish"
            description="Dispetcher va ustalar o'rtasidagi tezkor xabarlar va bildirishnomalar uchun bo'lim."
          />
        );
      case 'settings':
        return (
          <SectionPlaceholder
            title="Sozlamalar"
            description="Tizim sozlamalari, rol boshqaruvi va interfeys parametrlarini shu yerda sozlang."
          />
        );
      case 'map':
        return <InteractiveMap />;
      case 'customer':
        return <CustomerPanel />;
      default:
        return <Dashboard />;
    }
  };

  if (currentUser?.role === 'customer') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-[#f5f7fb] text-slate-900"
      >
        <Navbar currentUser={currentUser} onLogout={handleLogout} title={getPageTitle()} />
        <Notifications />

        {/* Customer View */}
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="pt-24 pb-8 px-6 max-w-6xl mx-auto"
        >
          <CustomerPanel />
        </motion.main>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#f5f7fb] text-slate-900"
    >
      <Navbar currentUser={currentUser} onLogout={handleLogout} title={getPageTitle()} />

      <Sidebar active={activePage} onNavigate={setActivePage} items={getSidebarItems()} />
      <Notifications />

      {/* Main Content */}
      <motion.main
        key={activePage}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="ml-[272px] pt-20 pb-8 px-6"
      >
        {renderContent()}
      </motion.main>
    </motion.div>
  );
}

export default App;
