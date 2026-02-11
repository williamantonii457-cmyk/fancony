
import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, ExternalLink } from 'lucide-react';

const ContactView: React.FC = () => {
  const contacts = [
    { type: 'Tel', value: '923 463 568', href: 'tel:923463568' },
    { type: 'Tel', value: '949 818 903', href: 'tel:949818903' },
    { type: 'Tel', value: '954 940 007', href: 'tel:954940007' },
  ];

  return (
    <div className="px-5 pb-8 animate-in slide-in-from-right-4 duration-500">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Contactos</h2>
        <p className="text-slate-500 text-sm mt-1">Estamos prontos para atender as suas necessidades.</p>
      </header>

      <div className="space-y-4">
        {/* Phone Numbers */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-xl flex items-center justify-center">
              <Phone size={20} />
            </div>
            <h3 className="font-bold text-slate-900">Telefones</h3>
          </div>
          <div className="space-y-3">
            {contacts.map((c, i) => (
              <a 
                key={i} 
                href={c.href}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-blue-50 transition-colors group"
              >
                <span className="font-medium text-slate-700">{c.value}</span>
                <ExternalLink size={14} className="text-slate-300 group-hover:text-blue-900" />
              </a>
            ))}
          </div>
        </div>

        {/* Email */}
        <a 
          href="mailto:comercialfancony1@gmail.com"
          className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex items-center gap-4 active:bg-slate-50"
        >
          <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-xl flex items-center justify-center shrink-0">
            <Mail size={20} />
          </div>
          <div className="overflow-hidden">
            <h3 className="font-bold text-slate-900 text-sm">E-mail Comercial</h3>
            <p className="text-xs text-slate-500 truncate">comercialfancony1@gmail.com</p>
          </div>
        </a>

        {/* Address */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-xl flex items-center justify-center shrink-0">
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Sede</h3>
              <p className="text-xs text-slate-500">Mutamba, Rua Moisés Cardoso</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl">
            Edifício Artur Torres, 1º Andar, Apto 14, Luanda, Angola.
          </p>
        </div>

        {/* WhatsApp Button */}
        <button className="w-full bg-[#25D366] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-green-500/20 active:scale-95 transition-all">
          <MessageSquare size={20} />
          Falar via WhatsApp
        </button>
      </div>
    </div>
  );
};

export default ContactView;
