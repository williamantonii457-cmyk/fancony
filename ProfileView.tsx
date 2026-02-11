
import React from 'react';
import { User } from '../types';
import { User as UserIcon, LogOut, Bell, Shield, Clock, ChevronRight } from 'lucide-react';

interface ProfileViewProps {
  user: User | null;
  onLogout: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onLogout }) => {
  const menuItems = [
    { label: 'Meus Pedidos', icon: <Clock size={20} />, color: 'text-blue-600' },
    { label: 'Notificações', icon: <Bell size={20} />, color: 'text-orange-500' },
    { label: 'Privacidade', icon: <Shield size={20} />, color: 'text-green-600' },
  ];

  return (
    <div className="px-5 pb-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col items-center py-8">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-900 mb-4 shadow-inner">
          <UserIcon size={48} />
        </div>
        <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
        <p className="text-sm text-slate-500">{user?.email}</p>
        <span className="mt-2 text-[10px] font-bold bg-blue-900 text-white px-3 py-1 rounded-full uppercase tracking-widest">
          Cliente Gold
        </span>
      </div>

      <div className="space-y-3 mt-4">
        {menuItems.map((item, i) => (
          <button 
            key={i}
            className="w-full bg-white border border-slate-100 p-4 rounded-2xl flex items-center justify-between shadow-sm active:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className={item.color}>{item.icon}</div>
              <span className="font-bold text-slate-700">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
          </button>
        ))}

        <button 
          onClick={onLogout}
          className="w-full mt-6 bg-red-50 text-red-600 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 active:bg-red-100 transition-all"
        >
          <LogOut size={20} />
          Terminar Sessão
        </button>
      </div>

      <div className="mt-12 text-center">
        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">FANÇONY MULTIFUNÇÕES v1.0.4</p>
      </div>
    </div>
  );
};

export default ProfileView;
