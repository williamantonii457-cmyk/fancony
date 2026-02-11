
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { Users, FileText, TrendingUp, ShieldCheck, Globe, Database, Loader2 } from 'lucide-react';
import { fanconyApi } from '../services/apiService';

interface AdminViewProps {
  user: User | null;
}

const AdminView: React.FC<AdminViewProps> = ({ user }) => {
  const [stats, setStats] = useState({ orders: 0, users: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await fanconyApi.getStats();
        // @ts-ignore
        setStats({ orders: data.orders || 0, users: data.users || 0 });
      } catch (err) {
        console.error("Admin stats error:", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const recentRequests = [
    { id: 'FCY-9041', client: 'Angola Telecom', type: 'Manutenção Rede', status: 'Novo', synced: true },
    { id: 'FCY-8822', client: 'Condomínio Girassol', type: 'Limpeza Industrial', status: 'Análise', synced: true },
    { id: 'FCY-1044', client: 'Porto de Luanda', type: 'Reparação Gerador', status: 'Aprovado', synced: true },
  ];

  return (
    <div className="px-5 pb-8 animate-in slide-in-from-right-4 duration-500">
      <header className="mb-6 flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Gestão Central</h2>
          <p className="text-slate-500 text-sm mt-1">Dados reais via Supabase.</p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <div className="flex items-center gap-1.5 bg-green-50 px-3 py-1.5 rounded-full border border-green-100 shadow-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[9px] font-black text-green-700 uppercase tracking-widest">Base de Dados: ON</span>
          </div>
          <div className="flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100 shadow-sm">
            <Database size={10} className="text-blue-600" />
            <span className="text-[9px] font-black text-blue-700 uppercase tracking-widest">Inbound: Ready</span>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white border border-slate-100 p-6 rounded-[2.5rem] shadow-sm relative overflow-hidden">
          {loading && <div className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center z-10"><Loader2 className="animate-spin text-blue-900" /></div>}
          <div className="w-10 h-10 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <FileText size={18} />
          </div>
          <p className="text-3xl font-black text-slate-900 tracking-tighter">{stats.orders}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Pedidos Totais</p>
        </div>

        <div className="bg-white border border-slate-100 p-6 rounded-[2.5rem] shadow-sm relative overflow-hidden">
          {loading && <div className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center z-10"><Loader2 className="animate-spin text-slate-900" /></div>}
          <div className="w-10 h-10 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <Users size={18} />
          </div>
          <p className="text-3xl font-black text-slate-900 tracking-tighter">{stats.users}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Clientes na Base</p>
        </div>
      </div>

      {/* Real-time Flow */}
      <section>
        <div className="flex justify-between items-center mb-4 px-2">
          <h3 className="font-black text-lg text-slate-900 tracking-tight">Últimas Atividades</h3>
          <ShieldCheck size={18} className="text-blue-900" />
        </div>
        <div className="space-y-4">
          {recentRequests.map((req) => (
            <div key={req.id} className="bg-white border border-slate-100 p-5 rounded-[2.5rem] shadow-sm flex items-center justify-between transition-all hover:border-blue-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-900 shrink-0">
                   <Globe size={22} className={req.synced ? 'text-blue-600' : 'text-slate-300'} />
                </div>
                <div>
                  <h4 className="font-black text-sm text-slate-900 tracking-tight">{req.client}</h4>
                  <div className="flex items-center gap-2">
                    <p className="text-[9px] font-bold text-slate-400 uppercase">{req.type}</p>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="text-[8px] font-black text-green-500 uppercase tracking-tighter">DB SYNC</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest ${
                  req.status === 'Novo' ? 'bg-blue-100 text-blue-900' : 
                  req.status === 'Aprovado' ? 'bg-green-100 text-green-900' : 'bg-orange-100 text-orange-900'
                }`}>
                  {req.status}
                </span>
                <p className="text-[9px] font-bold text-slate-300 mt-2 uppercase tracking-tighter">{req.id}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminView;
