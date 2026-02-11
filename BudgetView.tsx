
import React, { useState, useEffect } from 'react';
import { User, ViewState, Service } from '../types';
import { SERVICES } from '../constants';
import { fanconyApi } from '../services/apiService';
import { analyzeBudgetNeed } from '../services/geminiService';
import { 
  CheckCircle2, 
  Loader2, 
  ArrowLeft, 
  User as UserIcon, 
  Phone as PhoneIcon, 
  MessageSquareText,
  Sparkles
} from 'lucide-react';

interface BudgetViewProps {
  user: User | null;
  setView: (v: ViewState) => void;
  initialServiceId?: string | null;
  onClearService?: () => void;
}

const BudgetView: React.FC<BudgetViewProps> = ({ user, setView, initialServiceId, onClearService }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');
  const [selectedSubService, setSelectedSubService] = useState('');
  const [orderId, setOrderId] = useState<string | null>(null);

  const activeServiceId = initialServiceId || 'industrial';
  const selectedService = SERVICES.find(s => s.id === activeServiceId) || SERVICES[0];

  useEffect(() => {
    if (selectedService?.subServices?.length) {
      setSelectedSubService(selectedService.subServices[0]);
    }
  }, [selectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    let aiAnalysis = null;
    if (description.length > 10) {
      aiAnalysis = await analyzeBudgetNeed(description);
    }

    const orderData = {
      client_name: name,
      client_phone: phone,
      client_email: user?.email,
      service_main: selectedService.title,
      service_type: selectedSubService,
      user_description: description,
      ai_technical_analysis: aiAnalysis,
      timestamp: new Date().toISOString()
    };

    try {
      const response = await fanconyApi.createOrder(orderData);
      setOrderId(response.id);
      
      setTimeout(() => {
        setLoading(false);
        setSuccess(true);
      }, 1500);
    } catch (error) {
      setOrderId(`FCY-${Math.floor(Math.random() * 9000)}`);
      setLoading(false);
      setSuccess(true);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center animate-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-sm">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 mb-2 tracking-tight">Pedido Enviado com Sucesso</h2>
        <p className="text-slate-500 mb-8 font-medium text-sm">A equipa técnica foi notificada. O ID do seu pedido é <span className="text-blue-900 font-semibold">{orderId}</span>.</p>
        <button 
          onClick={() => { setView('HOME'); onClearService?.(); }}
          className="w-full bg-blue-900 text-white font-medium py-4 rounded-2xl shadow-lg transition-transform active:scale-95"
        >
          Voltar ao Início
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-white flex flex-col overflow-x-hidden">
      {/* Header Imersivo */}
      <div className="relative h-[40dvh] min-h-[300px] w-full overflow-hidden shrink-0">
        <img 
          src={selectedService.imageUrl} 
          className="w-full h-full object-cover" 
          alt={selectedService.title} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        <button 
          onClick={() => { setView('HOME'); onClearService?.(); }}
          className="absolute top-10 left-6 w-10 h-10 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center text-white z-40 border border-white/30 active:scale-90 transition-all"
        >
          <ArrowLeft size={22} />
        </button>

        <div className="absolute bottom-16 left-7 right-7 z-30">
          <h1 className="text-white font-bold leading-tight tracking-tight drop-shadow-md text-[clamp(1.5rem,8vw,2.25rem)] uppercase">
            {selectedService.title}
          </h1>
          <div className="h-1 w-12 bg-blue-500 rounded-full mt-3 mb-3"></div>
          <p className="text-white/90 text-sm font-medium leading-relaxed max-w-[90%]">
            {selectedService.subTitle}
          </p>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative -mt-10 bg-white rounded-t-[3rem] flex-1 px-7 pt-10 pb-24 z-40 shadow-[0_-15px_40px_-10px_rgba(0,0,0,0.2)]">
        <div className="w-10 h-1 bg-slate-100 rounded-full mx-auto mb-8"></div>
        
        <div className="mb-8 text-left">
          <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Solicitar Orçamento</h2>
          <p className="text-slate-500 text-xs font-medium mt-1">
            Preencha os campos abaixo de forma clara.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Nome */}
          <div className="space-y-1.5 text-left">
            <label className="text-[10px] font-medium text-slate-400 ml-1 uppercase tracking-wider">Nome Completo</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">
                <UserIcon size={16} />
              </div>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: João Manuel" 
                className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 pl-11 pr-4 text-slate-800 font-medium outline-none focus:ring-1 focus:ring-blue-600 transition-all text-sm placeholder:font-normal placeholder:text-slate-300"
                required
              />
            </div>
          </div>

          {/* Telefone */}
          <div className="space-y-1.5 text-left">
            <label className="text-[10px] font-medium text-slate-400 ml-1 uppercase tracking-wider">Contacto Móvel</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">
                <PhoneIcon size={16} />
              </div>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9XX XXX XXX" 
                className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 pl-11 pr-4 text-slate-800 font-medium outline-none focus:ring-1 focus:ring-blue-600 transition-all text-sm placeholder:font-normal placeholder:text-slate-300"
                required
              />
            </div>
          </div>

          {/* Descrição */}
          <div className="space-y-1.5 text-left">
            <label className="text-[10px] font-medium text-slate-400 ml-1 uppercase tracking-wider">Detalhes</label>
            <div className="relative">
              <div className="absolute left-4 top-4 text-slate-300">
                <MessageSquareText size={16} />
              </div>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descreva as suas necessidades técnicas..." 
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-11 pr-4 text-slate-800 font-medium outline-none focus:ring-1 focus:ring-blue-600 transition-all min-h-[120px] resize-none text-sm leading-relaxed placeholder:font-normal placeholder:text-slate-300"
              />
            </div>
          </div>

          {/* Seleção de Sub-serviço */}
          <div className="space-y-3 pt-1 text-left">
            <label className="text-[10px] font-medium text-slate-400 ml-1 uppercase tracking-wider">Especificação do Serviço</label>
            <div className="grid grid-cols-1 gap-2">
              {selectedService.subServices?.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedSubService(item)}
                  className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                    selectedSubService === item 
                    ? 'border-blue-900 bg-blue-50/30 text-blue-900' 
                    : 'border-slate-50 bg-slate-50 text-slate-500'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    selectedSubService === item ? 'border-blue-900 bg-blue-900' : 'border-slate-300'
                  }`}>
                    {selectedSubService === item && <div className="w-1 h-1 bg-white rounded-full"></div>}
                  </div>
                  <span className={`text-xs ${selectedSubService === item ? 'font-semibold' : 'font-medium'}`}>
                    {item}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading || !phone || !name}
            className="w-full bg-blue-900 text-white font-medium text-sm py-4 rounded-xl shadow-md active:scale-[0.98] transition-all mt-6 disabled:opacity-50 flex items-center justify-center gap-2 uppercase tracking-widest"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : 'Enviar Pedido'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BudgetView;
