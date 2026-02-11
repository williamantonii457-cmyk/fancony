
import React from 'react';
import { Home, Briefcase, FileText, Phone, User, Shield } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (v: ViewState) => void;
  isAdmin?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, isAdmin }) => {
  const items = [
    { icon: <Home size={22} />, label: 'Início', view: 'HOME' as ViewState },
    { icon: <Briefcase size={22} />, label: 'Serviços', view: 'SERVICES' as ViewState },
    { icon: <FileText size={22} />, label: 'Orçamentos', view: 'BUDGET' as ViewState },
    { icon: <Phone size={22} />, label: 'Contactos', view: 'CONTACT' as ViewState },
    { icon: isAdmin ? <Shield size={22} /> : <User size={22} />, label: isAdmin ? 'Admin' : 'Perfil', view: isAdmin ? 'ADMIN' as ViewState : 'PROFILE' as ViewState },
  ];

  return (
    <nav className="absolute bottom-0 left-0 w-full bg-white/95 backdrop-blur-lg border-t border-slate-100 flex justify-around items-center pt-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))] px-2 z-[60] shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]">
      {items.map((item) => (
        <button
          key={item.view}
          onClick={() => setView(item.view)}
          className={`flex flex-col items-center gap-1.5 transition-all duration-300 active:scale-90 ${
            currentView === item.view ? 'text-blue-900' : 'text-slate-400'
          }`}
        >
          <div className={`p-1 rounded-xl transition-all ${currentView === item.view ? 'bg-blue-50' : 'bg-transparent'}`}>
            {item.icon}
          </div>
          <span className={`text-[9px] font-black uppercase tracking-widest transition-opacity ${currentView === item.view ? 'opacity-100' : 'opacity-60'}`}>
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
};

export default Navbar;
