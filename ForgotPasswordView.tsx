
import React, { useState, useEffect } from 'react';
import { ViewState } from '../types';
import { fanconyApi } from '../services/apiService';
import { 
  Mail, 
  ArrowLeft, 
  Loader2, 
  CheckCircle2, 
  ShieldAlert, 
  ExternalLink, 
  KeyRound, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  RefreshCw,
  Info,
  ShieldQuestion
} from 'lucide-react';

interface ForgotPasswordViewProps {
  setView: (v: ViewState) => void;
}

type Step = 'EMAIL_INPUT' | 'CODE_VERIFICATION' | 'NEW_PASSWORD' | 'COMPLETED';

const ForgotPasswordView: React.FC<ForgotPasswordViewProps> = ({ setView }) => {
  const [step, setStep] = useState<Step>('EMAIL_INPUT');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<'IDLE' | 'LOADING' | 'ERROR' | 'SUCCESS'>('IDLE');
  const [errorMsg, setErrorMsg] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('LOADING');
    setErrorMsg('');
    
    try {
      // O sistema agora é resiliente e não lança erro se o backend de e-mail falhar.
      await fanconyApi.requestResetCode(email);
      
      setStatus('IDLE');
      setStep('CODE_VERIFICATION');
      setResendTimer(45);
    } catch (err: any) {
      setErrorMsg(err.message || "Não foi possível validar o e-mail.");
      setStatus('ERROR');
      setTimeout(() => setStatus('IDLE'), 3000);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value && !/^\d+$/.test(value)) return;
    if (value.length > 1) value = value.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const enteredCode = otp.join('');
    if (enteredCode.length < 6) return;
    
    setStatus('LOADING');
    setErrorMsg('');
    
    try {
      await fanconyApi.verifyResetCode(email, enteredCode);
      setStatus('IDLE');
      setStep('NEW_PASSWORD');
    } catch (err: any) {
      setErrorMsg(err.message || "Código incorreto.");
      setStatus('ERROR');
      setTimeout(() => setStatus('IDLE'), 3000);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setErrorMsg("Senhas não coincidem.");
      return;
    }
    
    setStatus('LOADING');
    try {
      await fanconyApi.resetPassword(email, newPassword);
      setStatus('IDLE');
      setStep('COMPLETED');
    } catch (err: any) {
      setErrorMsg(err.message || "Erro ao salvar.");
      setStatus('ERROR');
    }
  };

  if (step === 'EMAIL_INPUT') {
    return (
      <div className="px-6 py-12 flex flex-col h-full animate-in slide-in-from-bottom-4 duration-500">
        <button onClick={() => setView('AUTH')} className="flex items-center gap-2 text-slate-500 hover:text-blue-900 transition-colors mb-10">
          <ArrowLeft size={20} />
          <span className="text-sm font-black uppercase tracking-widest">Voltar</span>
        </button>

        <div className="mb-12 text-center">
          <div className="w-24 h-24 bg-blue-50 text-blue-900 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-900/10 border border-blue-100">
            <ShieldQuestion size={40} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase">Segurança FANÇONY</h2>
          <p className="text-slate-500 mt-3 text-sm font-medium leading-relaxed px-6">
            Digite o seu e-mail corporativo para iniciarmos o protocolo de restauração.
          </p>
        </div>

        {status === 'ERROR' && (
          <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-black text-center border border-red-100 flex items-center justify-center gap-2">
            <ShieldAlert size={16} /> {errorMsg}
          </div>
        )}

        <form onSubmit={handleEmailSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Credencial (E-mail)</label>
            <div className="relative">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemplo@gmail.com" 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 pl-16 pr-6 outline-none focus:border-blue-900 transition-all font-bold text-slate-900 shadow-inner"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={status === 'LOADING' || !email}
            className="w-full bg-blue-900 text-white font-black py-6 rounded-3xl shadow-[0_20px_40px_-10px_rgba(30,58,138,0.4)] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 text-sm uppercase tracking-widest"
          >
            {status === 'LOADING' ? <Loader2 className="animate-spin" size={24} /> : 'Autenticar e Enviar'}
          </button>
        </form>
      </div>
    );
  }

  if (step === 'CODE_VERIFICATION') {
    return (
      <div className="px-6 py-12 flex flex-col h-full animate-in fade-in duration-500">
        <button onClick={() => setStep('EMAIL_INPUT')} className="flex items-center gap-2 text-slate-500 hover:text-blue-900 transition-colors mb-10">
          <ArrowLeft size={20} />
          <span className="text-sm font-bold uppercase">Trocar E-mail</span>
        </button>

        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-50 text-blue-900 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-blue-100">
            <ShieldAlert size={36} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight italic uppercase">Validar Código</h2>
          <p className="text-slate-500 mt-2 text-xs font-medium leading-relaxed">
            Protocolo enviado para:<br/>
            <span className="font-black text-blue-900 block mt-1">{email}</span>
          </p>
        </div>

        <div className="flex justify-between gap-2 mb-10 mt-6">
          {otp.map((digit, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              type="text"
              inputMode="numeric"
              value={digit}
              onChange={(e) => handleOtpChange(i, e.target.value)}
              className="w-full h-16 bg-white border-2 border-slate-100 rounded-2xl text-center text-2xl font-black focus:border-blue-900 transition-all shadow-sm outline-none"
            />
          ))}
        </div>

        {status === 'ERROR' && (
          <p className="text-red-500 text-[11px] text-center font-black mb-8 uppercase tracking-widest animate-pulse">
            {errorMsg}
          </p>
        )}

        <div className="space-y-4">
          <button 
            onClick={handleVerifyOtp}
            disabled={status === 'LOADING' || otp.includes('')}
            className="w-full bg-blue-900 text-white font-black py-6 rounded-3xl shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 text-sm uppercase tracking-widest"
          >
            {status === 'LOADING' ? <Loader2 className="animate-spin" size={24} /> : 'Validar Agora'}
          </button>

          <div className="flex flex-col items-center gap-5 pt-6">
            <button 
              onClick={handleEmailSubmit}
              disabled={resendTimer > 0}
              className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-all ${resendTimer > 0 ? 'text-slate-300' : 'text-blue-900 hover:scale-105'}`}
            >
              <RefreshCw size={14} className={resendTimer > 0 ? '' : 'animate-spin-slow'} />
              {resendTimer > 0 ? `Novo código em ${resendTimer}s` : 'Solicitar Novo Código'}
            </button>
            
            <button 
              onClick={() => window.open('https://mail.google.com', '_blank')}
              className="flex items-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-50 px-6 py-3 rounded-full border border-slate-200 hover:bg-slate-100 transition-colors"
            >
              Abrir Caixa de Entrada <ExternalLink size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'NEW_PASSWORD') {
    return (
      <div className="px-6 py-12 flex flex-col h-full animate-in slide-in-from-right-4 duration-500">
        <div className="mb-12">
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase">Nova Senha</h2>
          <p className="text-slate-500 mt-2 text-sm leading-relaxed font-medium">Siga os padrões de segurança FANÇONY para a sua nova credencial.</p>
        </div>

        {errorMsg && (
          <div className="mb-8 p-4 bg-orange-50 text-orange-700 rounded-2xl text-xs font-black border border-orange-100 flex items-center gap-2">
            <Info size={16} /> {errorMsg}
          </div>
        )}

        <form onSubmit={handleResetPassword} className="space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Nova Palavra-passe</label>
            <div className="relative">
              <KeyRound className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type={showPassword ? 'text' : 'password'} 
                value={newPassword}
                onChange={(e) => { setNewPassword(e.target.value); setErrorMsg(''); }}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 pl-16 pr-14 outline-none focus:border-blue-900 font-bold text-slate-900 shadow-inner"
                placeholder="Mínimo 8 caracteres"
                required
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 p-2"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Confirmar Senha</label>
            <div className="relative">
              <ShieldCheck className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input 
                type={showPassword ? 'text' : 'password'} 
                value={confirmPassword}
                onChange={(e) => { setConfirmPassword(e.target.value); setErrorMsg(''); }}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-5 pl-16 pr-6 outline-none focus:border-blue-900 font-bold text-slate-900 shadow-inner"
                placeholder="Repita a nova senha"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={status === 'LOADING' || !newPassword || newPassword !== confirmPassword}
            className="w-full bg-blue-900 text-white font-black py-6 rounded-3xl shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 text-sm uppercase tracking-widest"
          >
            {status === 'LOADING' ? <Loader2 className="animate-spin" size={24} /> : 'Atualizar Credencial'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="px-8 py-20 flex flex-col items-center justify-center text-center h-full animate-in zoom-in duration-600">
      <div className="w-28 h-28 bg-green-50 text-green-600 rounded-[2.5rem] flex items-center justify-center mb-10 shadow-2xl shadow-green-600/10 border border-green-100 animate-bounce">
        <CheckCircle2 size={56} />
      </div>
      <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter italic uppercase">Senha Atualizada</h2>
      <p className="text-slate-500 mb-14 leading-relaxed font-bold text-sm px-6">
        O seu novo protocolo de segurança foi registado. Já pode aceder à plataforma FANÇONY com as novas credenciais.
      </p>
      
      <button 
        onClick={() => setView('AUTH')}
        className="w-full bg-blue-900 text-white font-black py-6 rounded-3xl shadow-[0_30px_60px_-15px_rgba(30,58,138,0.5)] active:scale-95 transition-all text-sm uppercase tracking-widest"
      >
        Aceder Agora
      </button>
      
      <style>{`
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default ForgotPasswordView;
