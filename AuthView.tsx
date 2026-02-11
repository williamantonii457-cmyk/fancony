
import React, { useState } from 'react';
import { User, UserRole, ViewState } from '../types';
import { Mail, Lock, User as UserIcon, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { fanconyApi } from '../services/apiService';

interface AuthViewProps {
  onLogin: (user: User) => void;
  setView: (v: ViewState) => void;
}

const AuthView: React.FC<AuthViewProps> = ({ onLogin, setView }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let userData;
      if (isLogin) {
        // Tenta buscar o perfil no banco real
        userData = await fanconyApi.login(email);
      } else {
        // Cria novo perfil no banco real
        userData = await fanconyApi.signUp(email, name);
      }
      
      onLogin({
        id: userData.id || Math.random().toString(),
        name: userData.name,
        email: userData.email,
        role: userData.role as UserRole,
        phone: userData.phone
      });
      
    } catch (err: any) {
      console.error("Auth error:", err);
      setError(isLogin ? "Credenciais inválidas ou utilizador não registado." : "Erro ao criar conta. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-6 py-12 flex flex-col h-full animate-in fade-in duration-700">
      <div className="mb-10 text-center">
        <div className="w-32 h-32 flex items-center justify-center mx-auto mb-4 drop-shadow-xl">
           <img 
            src="https://res.cloudinary.com/dcneslqwc/image/upload/v1769884738/a_Crie_uma_apresenta%C3%A7%C3%A3_1_-Photoroom_wnq0vu.png" 
            alt="FANÇONY Logo" 
            className="w-full h-full object-contain"
           />
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Bem-vindo à FANÇONY</h2>
      </div>

      <div className="flex bg-slate-100 p-1 rounded-2xl mb-8">
        <button 
          onClick={() => { setIsLogin(true); setError(null); }}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${isLogin ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500'}`}
        >
          Login
        </button>
        <button 
          onClick={() => { setIsLogin(false); setError(null); }}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${!isLogin ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500'}`}
        >
          Registo
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 animate-in slide-in-from-top-2">
          <AlertCircle size={20} className="shrink-0" />
          <p className="text-xs font-bold uppercase tracking-tight">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Nome Completo</label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: João Silva" 
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                required
              />
            </div>
          </div>
        )}

        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">E-mail</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com" 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">Palavra-passe</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
              required
            />
          </div>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full bg-blue-900 text-white font-bold py-5 rounded-2xl shadow-2xl shadow-blue-900/30 active:scale-95 transition-transform flex items-center justify-center gap-2 mt-4 disabled:opacity-70"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <>
              {isLogin ? 'Entrar Agora' : 'Finalizar Registo'}
              <ArrowRight size={20} />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center">
        <button 
          onClick={() => setView('FORGOT_PASSWORD')}
          className="text-xs font-bold text-blue-900 underline underline-offset-4 tracking-tight"
        >
          Esqueceu a senha? Recuperar conta
        </button>
      </div>
    </div>
  );
};

export default AuthView;
