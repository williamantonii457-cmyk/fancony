
import React from 'react';
import { Target, ShieldCheck, Heart } from 'lucide-react';

const AboutView: React.FC = () => {
  return (
    <div className="px-5 pb-8 animate-in slide-in-from-right-4 duration-500">
      <header className="mb-8">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Quem Somos</h2>
        <p className="text-slate-500 text-sm mt-1 leading-relaxed">Conheça o rigor e o compromisso da equipa FANÇONY em Angola.</p>
      </header>

      <div className="space-y-8">
        {/* Imagem Real da Equipa/Trabalho */}
        <section className="relative rounded-[2rem] overflow-hidden h-48 shadow-xl border-4 border-white">
          <img 
            src="https://res.cloudinary.com/dcneslqwc/image/upload/v1769735719/597111382_122153451668906867_2840386911149012797_n_lpxtv5.jpg" 
            className="w-full h-full object-cover" 
            alt="Equipa FANÇONY"
          />
          <div className="absolute inset-0 bg-blue-950/60 flex items-center justify-center p-8 text-center">
            <p className="text-white font-black text-base leading-snug italic tracking-tight">
              "Liderança em soluções industriais e civis, com o rigor que Angola exige."
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-blue-50 p-6 rounded-[2rem]">
            <div className="w-12 h-12 bg-blue-900 text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-900/20">
              <Target size={22} />
            </div>
            <h3 className="font-black text-slate-900 mb-2 tracking-tight">Nossa Missão</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Prestar serviços de excelência com foco na inovação e na satisfação plena dos nossos clientes, promovendo o desenvolvimento sustentável das infraestruturas nacionais.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-[2rem]">
            <div className="w-12 h-12 bg-blue-900 text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-900/20">
              <ShieldCheck size={22} />
            </div>
            <h3 className="font-black text-slate-900 mb-2 tracking-tight">Nosso Compromisso</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Garantimos qualidade técnica rigorosa em cada projeto, desde a pequena manutenção doméstica até às grandes obras de engenharia industrial em todo o território angolano.
            </p>
          </div>

          <div className="bg-white border border-slate-100 p-6 rounded-[2rem] shadow-sm">
            <div className="w-12 h-12 bg-blue-900 text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-900/20">
              <Heart size={22} />
            </div>
            <h3 className="font-black text-slate-900 mb-2 tracking-tight">Diferenciais FANÇONY</h3>
            <ul className="text-sm text-slate-600 space-y-3 font-medium">
              <li className="flex gap-3">
                <span className="text-blue-900 font-black">•</span> 
                Equipa técnica certificada com vasta experiência.
              </li>
              <li className="flex gap-3">
                <span className="text-blue-900 font-black">•</span> 
                Suporte de emergência 24/7 em áreas industriais críticas.
              </li>
              <li className="flex gap-3">
                <span className="text-blue-900 font-black">•</span> 
                Transparência total na gestão de orçamentos e prazos.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutView;
