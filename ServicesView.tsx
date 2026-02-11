
import React from 'react';
import { ViewState } from '../types';
import { SERVICES } from '../constants';
import { ChevronRight } from 'lucide-react';

interface ServicesViewProps {
  setView: (v: ViewState) => void;
  onSelectService?: (id: string) => void;
}

const ServicesView: React.FC<ServicesViewProps> = ({ setView, onSelectService }) => {
  return (
    <div className="px-5 pb-8 animate-in slide-in-from-right-4 duration-500">
      <header className="mb-8">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Nossos Serviços</h2>
        <p className="text-slate-500 text-sm mt-1 leading-relaxed">Excelência técnica e multifuncionalidade ao serviço de Angola.</p>
      </header>

      <div className="space-y-8">
        {SERVICES.map((service) => (
          <div 
            key={service.id}
            className="group bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all"
          >
            {/* Service Image Header */}
            <div className="relative h-48 overflow-hidden">
              <img 
                src={service.imageUrl} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
              
              {/* Floating Badge Category */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-lg">
                <span className="text-[10px] font-black text-blue-900 uppercase tracking-widest">
                  {service.category}
                </span>
              </div>
              
              {/* Icon Overlay */}
              <div className="absolute -bottom-6 left-8 w-14 h-14 bg-blue-900 text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-900/40 border-4 border-white z-10">
                {service.icon}
              </div>
            </div>
            
            <div className="p-8 pt-10">
              <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight">{service.title}</h3>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">
                {service.description}
              </p>
              
              <button 
                onClick={() => onSelectService?.(service.id)}
                className="w-full py-4 bg-blue-50 text-blue-900 font-bold text-sm rounded-2xl flex items-center justify-center gap-2 group-hover:bg-blue-900 group-hover:text-white transition-all shadow-sm"
              >
                Solicitar Orçamento Grátis
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesView;
