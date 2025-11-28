import React, { useState } from 'react';
import { User, Mail, Shield, CreditCard, Clock, Users as UsersIcon, Plus, Zap, Check, LogOut } from 'lucide-react';
import PaymentModal from './PaymentModal';

interface UserProfileProps {
    onLogout: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ onLogout }) => {
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({ name: 'Pro Enterprise', price: 'R$ 299,00' });

  const openPayment = (name: string, price: string) => {
      setSelectedPlan({ name, price });
      setIsPaymentOpen(true);
  }

  return (
    <div className="pb-20">
        <PaymentModal 
            isOpen={isPaymentOpen} 
            onClose={() => setIsPaymentOpen(false)} 
            planName={selectedPlan.name}
            price={selectedPlan.price}
        />

        {/* Profile Header */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 mb-8 flex flex-col md:flex-row items-center gap-8 backdrop-blur-sm">
            <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl ring-4 ring-slate-800">
                MT
            </div>
            <div className="text-center md:text-left flex-1">
                <h2 className="text-2xl font-bold text-white mb-1">Marketing Team</h2>
                <p className="text-slate-400 mb-4">admin@adgenius.com</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                    <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs font-bold border border-green-500/20">Plano Enterprise</span>
                    <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-xs font-bold border border-indigo-500/20">Admin</span>
                </div>
            </div>
            <div className="flex flex-col gap-2 w-full md:w-auto">
                 <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 min-w-[200px]">
                    <p className="text-xs text-slate-400 mb-1">Créditos de IA</p>
                    <div className="flex justify-between items-end">
                        <span className="text-xl font-bold text-white">8,420</span>
                        <span className="text-xs text-slate-500">/ 10,000</span>
                    </div>
                    <div className="w-full h-1 bg-slate-700 rounded-full mt-2 overflow-hidden">
                        <div className="h-full bg-indigo-500 w-[84%]"></div>
                    </div>
                 </div>
                 <button 
                    onClick={() => openPayment('Créditos Adicionais', 'R$ 49,90')}
                    className="text-xs text-center text-indigo-400 hover:text-indigo-300 mt-2 hover:underline"
                 >
                    Comprar mais créditos
                 </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Team Members */}
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                        <UsersIcon size={20} className="text-slate-400"/> Membros da Equipe
                    </h3>
                    <button className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors">
                        <Plus size={18} />
                    </button>
                </div>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                             <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${i === 1 ? 'bg-purple-600' : i === 2 ? 'bg-pink-600' : 'bg-orange-600'}`}>
                                    {i === 1 ? 'JS' : i === 2 ? 'AM' : 'LR'}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white">{i === 1 ? 'João Silva' : i === 2 ? 'Ana Maria' : 'Lucas Ramos'}</p>
                                    <p className="text-xs text-slate-500">Editor</p>
                                </div>
                             </div>
                             <span className="text-xs text-green-500 bg-green-900/20 px-2 py-1 rounded">Ativo</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* General Settings */}
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 space-y-4">
                 <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                    <Shield size={20} className="text-slate-400"/> Configurações da Conta
                </h3>
                
                <button 
                    onClick={() => openPayment('Plano Premium Anual', 'R$ 2.990,00')}
                    className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-800 transition-colors rounded-xl border border-slate-800 group"
                >
                    <div className="flex items-center gap-3">
                        <CreditCard className="text-slate-400 group-hover:text-indigo-400 transition-colors" size={20} />
                        <div className="text-left">
                            <p className="text-sm font-medium text-white">Gerenciar Assinatura</p>
                            <p className="text-xs text-slate-500">Cartões, Pix e Faturas</p>
                        </div>
                    </div>
                    <div className="text-slate-500">{'>'}</div>
                </button>

                <button className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-slate-800 transition-colors rounded-xl border border-slate-800 group">
                    <div className="flex items-center gap-3">
                        <Mail className="text-slate-400 group-hover:text-indigo-400 transition-colors" size={20} />
                        <div className="text-left">
                            <p className="text-sm font-medium text-white">Notificações</p>
                            <p className="text-xs text-slate-500">Preferências de e-mail</p>
                        </div>
                    </div>
                    <div className="text-slate-500">{'>'}</div>
                </button>

                <button 
                    onClick={onLogout}
                    className="w-full flex items-center justify-between p-4 bg-slate-900/50 hover:bg-red-900/20 hover:border-red-900/50 transition-colors rounded-xl border border-slate-800 group mt-4"
                >
                    <div className="flex items-center gap-3">
                        <LogOut className="text-slate-400 group-hover:text-red-400 transition-colors" size={20} />
                        <div className="text-left">
                            <p className="text-sm font-medium text-white group-hover:text-red-400">Sair da Conta</p>
                            <p className="text-xs text-slate-500">Encerrar sessão atual</p>
                        </div>
                    </div>
                </button>
            </div>
        </div>

        {/* Upgrade Banner */}
        <div className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between border border-indigo-500/30 shadow-2xl">
            <div className="mb-6 md:mb-0">
                <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2"><Zap className="text-yellow-400" fill="currentColor"/> Upgrade para Global Scale</h3>
                <p className="text-indigo-200 max-w-lg">Desbloqueie geração ilimitada de vídeos Veo 4K, suporte prioritário e APIs dedicadas para sua agência.</p>
                <div className="flex gap-4 mt-4">
                    <div className="flex items-center gap-1 text-sm text-indigo-200"><Check size={16} /> Checkout Internacional</div>
                    <div className="flex items-center gap-1 text-sm text-indigo-200"><Check size={16} /> Multicaixa Express</div>
                </div>
            </div>
            <button 
                onClick={() => openPayment('Global Scale', 'R$ 599,00')}
                className="bg-white text-indigo-900 px-8 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg"
            >
                Fazer Upgrade Agora
            </button>
        </div>
    </div>
  );
};

export default UserProfile;