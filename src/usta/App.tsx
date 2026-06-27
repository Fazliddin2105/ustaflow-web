import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { useTaskStore } from './store';
import CurrentTaskPage from './pages/CurrentTaskPage';
import MapNavigationPage from './pages/MapNavigationPage';
import ReportsPage from './pages/ReportsPage';
import PaymentsPage from './pages/PaymentsPage';
import SettingsPage from './pages/SettingsPage';
import DashboardPage from './pages/DashboardPage';
import './index.css';

export default function App() {
  const { activePage, themeMode } = useTaskStore();

  const renderPage = () => {
    switch (activePage) {
      case 'asosiy':
        return <DashboardPage />;
      case 'vazifalar':
        return <CurrentTaskPage />;
      case 'xarita':
        return <MapNavigationPage />;
      case 'hisobotlar':
        return <ReportsPage />;
      case 'tolovlar':
        return <PaymentsPage />;
      case 'sozlamalar':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div
      className={`app-shell flex h-screen overflow-hidden transition-colors duration-500 ${themeMode === 'white' ? 'theme-white' : 'theme-blackblue'}
        ${themeMode === 'blackblue'
          ? 'bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-slate-100'
          : 'bg-gradient-to-br from-slate-100 via-white to-blue-100 text-slate-900'}
      `}
    >
      <Sidebar />
      
      <div className="content-area flex flex-col flex-1 overflow-hidden">
        <Header />
        
        <div className="flex-1 overflow-auto">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
