
import React from 'react';

const SplashView: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-[100] p-8 text-center text-blue-900">
      <div className="mb-8 transform scale-125">
        <div className="w-56 h-56 flex items-center justify-center animate-pulse drop-shadow-2xl">
           <img 
            src="https://res.cloudinary.com/dcneslqwc/image/upload/v1769884738/a_Crie_uma_apresenta%C3%A7%C3%A3_1_-Photoroom_wnq0vu.png" 
            alt="FANÇONY Logo" 
            className="w-full h-full object-contain"
           />
        </div>
      </div>
      <h1 className="text-3xl font-black tracking-tighter mb-1">FANÇONY</h1>
      <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px]">Multifunções</p>
      
      <div className="absolute bottom-12 w-full px-12">
        <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-900 w-1/2 animate-[loading_2s_infinite]"></div>
        </div>
      </div>
      
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default SplashView;
