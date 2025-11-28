import React, { useState } from 'react';
import { Mail, Phone, Lock, ArrowRight, Zap, Check } from 'lucide-react';

interface AuthScreenProps {
  onLogin: () => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-10 overflow-hidden">
        <div className="p-8 text-center border-b border-slate-800 bg-slate-900/50">
           <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white mb-4 shadow-lg shadow-indigo-900/50">
              <Zap size={24} fill="currentColor" />
           </div>
           <h1 className="text-2xl font-bold text-white mb-1">Bem-vindo ao AdGenius</h1>
           <p className="text-slate-400 text-sm">Sua suíte de marketing com Inteligência Artificial</p>
        </div>

        <div className="p-8">
           {/* Method Toggle */}
           <div className="flex bg-slate-800 p-1 rounded-lg mb-6">
              <button 
                onClick={() => setMethod('email')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${method === 'email' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                <Mail size={16} /> E-mail
              </button>
              <button 
                onClick={() => setMethod('phone')}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${method === 'phone' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                <Phone size={16} /> Telefone
              </button>
           </div>

           <form onSubmit={handleSubmit} className="space-y-4">
              {method === 'email' ? (
                 <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase">E-mail</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input type="email" required placeholder="seu@email.com" className="w-full bg-slate-950 border border-slate-700 rounded-lg py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                    </div>
                 </div>
              ) : (
                 <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase">Número de Telefone</label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input type="tel" required placeholder="+244 9XX XXX XXX" className="w-full bg-slate-950 border border-slate-700 rounded-lg py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                    </div>
                 </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase">Senha</label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input type="password" required placeholder="••••••••" className="w-full bg-slate-950 border border-slate-700 rounded-lg py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-900/30 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              >
                {loading ? 'Autenticando...' : isLogin ? 'Entrar na Plataforma' : 'Criar Conta Grátis'} <ArrowRight size={18} />
              </button>
           </form>

           <div className="mt-6 text-center">
              <button onClick={() => setIsLogin(!isLogin)} className="text-sm text-slate-400 hover:text-white underline">
                {isLogin ? 'Não tem uma conta? Cadastre-se' : 'Já tem conta? Faça login'}
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;