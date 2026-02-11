
import React, { useState, useEffect } from 'react';
import { ViewState, User, UserRole } from './types';
import SplashView from './views/SplashView';
import AuthView from './views/AuthView';
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import ServicesView from './views/ServicesView';
import BudgetView from './views/BudgetView';
import ContactView from './views/ContactView';
import ProfileView from './views/ProfileView';
import AdminView from './views/AdminView';
import ForgotPasswordView from './views/ForgotPasswordView';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('SPLASH');
  const [user, setUser] = useState<User | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  useEffect(() => {
    if (view === 'SPLASH') {
      const timer = setTimeout(() => setView('AUTH'), 2500);
      return () => clearTimeout(timer);
    }
  }, [view]);

  const handleLogin = (u: User) => {
    setUser(u);
    setView('HOME');
  };

  const handleNavigateToBudget = (serviceId?: string) => {
    if (serviceId) setSelectedServiceId(serviceId);
    setView('BUDGET');
  };

  const renderView = () => {
    switch (view) {
      case 'SPLASH': return <SplashView />;
      case 'AUTH': return <AuthView onLogin={handleLogin} setView={setView} />;
      case 'HOME': return <HomeView setView={setView} onSelectService={handleNavigateToBudget} />;
      case 'ABOUT': return <AboutView />;
      case 'SERVICES': return <ServicesView setView={setView} onSelectService={handleNavigateToBudget} />;
      case 'BUDGET': return <BudgetView user={user} setView={setView} initialServiceId={selectedServiceId} onClearService={() => setSelectedServiceId(null)} />;
      case 'CONTACT': return <ContactView />;
      case 'PROFILE': return <ProfileView user={user} onLogout={() => { setUser(null); setView('AUTH'); }} />;
      case 'ADMIN': return <AdminView user={user} />;
      case 'FORGOT_PASSWORD': return <ForgotPasswordView setView={setView} />;
      default: return <HomeView setView={setView} onSelectService={handleNavigateToBudget} />;
    }
  };

  const isFullFrameView = ['SPLASH', 'AUTH', 'FORGOT_PASSWORD', 'BUDGET'].includes(view);

  return (
    <div className="h-[100dvh] w-full bg-slate-100 flex items-center justify-center">
      <div className="h-full w-full max-w-md bg-white shadow-2xl relative overflow-hidden flex flex-col border-x border-slate-200/50">
        
        {/* Main Content Area - Scrollable */}
        <main className={`flex-1 overflow-y-auto app-scroll-container ${!isFullFrameView ? 'pb-24' : ''}`}>
          {/* Top Safe Area Spacing for Notches */}
          <div className="h-[env(safe-area-inset-top,20px)] w-full shrink-0" />
          
          {renderView()}
        </main>

        {/* Navigation - Fixed inside the container */}
        {view !== 'SPLASH' && view !== 'AUTH' && view !== 'FORGOT_PASSWORD' && view !== 'BUDGET' && (
          <Navbar 
            currentView={view} 
            setView={setView} 
            isAdmin={user?.role === UserRole.ADMIN} 
          />
        )}
      </div>
    </div>
  );
};

export default App;
