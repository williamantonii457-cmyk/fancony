
import React from 'react';
import { ViewState } from '../types';
import { SERVICES, COLORS } from '../constants';
import { ArrowRight, ChevronRight, Calculator, HelpCircle, Image as ImageIcon } from 'lucide-react';

interface HomeViewProps {
  setView: (v: ViewState) => void;
  onSelectService?: (id: string) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ setView, onSelectService }) => {
  return (
    <div className="px-5 space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-12 pt-2">
      {/* Hero Section - Responsive height */}
      <section className="relative min-h-[220px] max-h-[300px] aspect-[4/3] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white mt-4">
        <img 
          src="https://res.cloudinary.com/dcneslqwc/image/upload/v1769816486/1769816411178_hpejmb.webp" 
          className="absolute inset-0 w-full h-full object-cover object-top" 
          alt="Operações Industriais FANÇONY" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/30 to-transparent flex flex-col justify-end p-6">
          <div className="bg-blue-600 w-fit px-3 py-1 rounded-full text-[9px] font-black text-white uppercase tracking-widest mb-3 shadow-lg">Líder em Angola</div>
          <h2 className="text-white text-xl md:text-2xl font-black leading-tight tracking-tight drop-shadow-md">Soluções Técnicas de Alta Performance</h2>
          <p className="text-blue-100/90 text-[10px] mt-1.5 font-bold uppercase tracking-wider">Indústria & Residência 24/7</p>
        </div>
      </section>

      {/* Quick Actions - Better touch targets */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => setView('BUDGET')}
          className="bg-blue-900 text-white p-5 rounded-[2rem] flex flex-col gap-3 shadow-xl shadow-blue-900/20 active:scale-95 transition-all"
        >
          <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
            <Calculator size={20} />
          </div>
          <span className="font-black text-xs uppercase tracking-wider text-left">Pedir Orçamento</span>
        </button>
        <button 
          onClick={() => setView('SERVICES')}
          className="bg-white border border-slate-100 text-slate-800 p-5 rounded-[2rem] flex flex-col gap-3 shadow-sm active:scale-95 transition-all"
        >
          <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-900">
            <HelpCircle size={20} />
          </div>
          <span className="font-black text-xs uppercase tracking-wider text-left">Nossos Serviços</span>
        </button>
      </div>

      {/* Nossa Galeria */}
      <section>
        <div className="flex justify-between items-center mb-5 px-1">
          <h3 className="font-black text-base text-slate-900 tracking-tight uppercase">Galeria de Obras</h3>
          <div className="bg-blue-50 p-2 rounded-xl"><ImageIcon size={16} className="text-blue-900" /></div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-sm border-2 border-white">
            <img src="https://res.cloudinary.com/dcneslqwc/image/upload/v1769816486/1769816411178_1_s4wxr5.webp" className="w-full h-full object-cover" alt="Projeto" />
          </div>
          <div className="aspect-square rounded-3xl overflow-hidden shadow-sm border-2 border-white">
            <img src="https://res.cloudinary.com/dcneslqwc/image/upload/v1769735719/599513051_122155295954906867_4530878156118859967_n_qpghsc.jpg" className="w-full h-full object-cover" alt="Projeto" />
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section>
        <div className="flex justify-between items-center mb-5 px-1">
          <h3 className="font-black text-base text-slate-900 tracking-tight uppercase">Destaques</h3>
          <button onClick={() => setView('SERVICES')} className="text-blue-900 text-[10px] font-black uppercase tracking-widest flex items-center bg-blue-50 px-4 py-2 rounded-full active:scale-95 transition-all">
            Ver Todos <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-4">
          {SERVICES.slice(0, 3).map((service) => (
            <div 
              key={service.id}
              onClick={() => onSelectService?.(service.id)}
              className="bg-white border border-slate-50 p-3.5 rounded-[1.75rem] shadow-sm flex items-center gap-4 active:bg-slate-50 transition-all active:scale-[0.98] cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-slate-100">
                <img src={service.imageUrl} className="w-full h-full object-cover" alt={service.title} />
              </div>
              <div className="flex-1">
                <h4 className="font-black text-[13px] text-slate-900 leading-tight mb-1">{service.title}</h4>
                <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{service.category}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                <ChevronRight size={16} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;
