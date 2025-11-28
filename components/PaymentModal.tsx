import React, { useState } from 'react';
import { X, CreditCard, QrCode, Globe, Smartphone, CheckCircle, Loader2 } from 'lucide-react';
import { PaymentMethodType } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName: string;
  price: string;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, planName, price }) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>('visa');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handlePayment = () => {
    setProcessing(true);
    // Simulate Payment Gateway processing
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2500);
    }, 2000);
  };

  const renderPaymentContent = () => {
    switch (selectedMethod) {
      case 'visa':
      case 'stripe':
        return (
          <div className="space-y-3 animate-in fade-in">
            <input type="text" placeholder="Número do Cartão" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
            <div className="flex gap-3">
              <input type="text" placeholder="MM/AA" className="w-1/2 bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
              <input type="text" placeholder="CVC" className="w-1/2 bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <input type="text" placeholder="Nome no Cartão" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
        );
      case 'pix':
        return (
          <div className="flex flex-col items-center justify-center p-4 space-y-4 animate-in fade-in">
            <div className="bg-white p-2 rounded-lg">
               <QrCode size={120} className="text-black" />
            </div>
            <p className="text-sm text-slate-400 text-center">Escaneie o QR Code com seu app bancário para pagar instantaneamente.</p>
            <div className="w-full bg-slate-900 p-2 rounded border border-slate-700 text-xs text-slate-400 break-all font-mono text-center">
                00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-426614174000
            </div>
          </div>
        );
      case 'multicaixa':
        return (
          <div className="space-y-4 animate-in fade-in">
             <div className="p-4 bg-orange-900/20 border border-orange-700/50 rounded-lg flex items-start gap-3">
                <Smartphone className="text-orange-500 shrink-0" />
                <div>
                    <h4 className="text-sm font-bold text-orange-200">Multicaixa Express</h4>
                    <p className="text-xs text-orange-200/70">Uma notificação será enviada para o seu telemóvel associado.</p>
                </div>
             </div>
             <input type="tel" placeholder="Número de Telemóvel (+244...)" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
        );
      case 'paypal':
        return (
           <div className="flex flex-col items-center justify-center p-6 space-y-4 animate-in fade-in bg-slate-900 rounded-lg border border-slate-800">
              <Globe className="text-blue-500" size={48} />
              <p className="text-sm text-slate-300 text-center">Você será redirecionado para o PayPal para concluir sua compra segura.</p>
           </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {success ? (
             <div className="w-full p-12 flex flex-col items-center justify-center text-center space-y-4 animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-900/50">
                    <CheckCircle size={40} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">Pagamento Confirmado!</h2>
                <p className="text-slate-400">Sua assinatura {planName} foi ativada com sucesso.</p>
             </div>
        ) : (
        <>
            {/* Sidebar Methods */}
            <div className="w-full md:w-1/3 bg-slate-900 p-4 border-r border-slate-800">
            <h3 className="text-xs font-bold text-slate-500 uppercase mb-4 px-2">Método de Pagamento</h3>
            <div className="space-y-2">
                <button onClick={() => setSelectedMethod('visa')} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all ${selectedMethod === 'visa' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                    <CreditCard size={18} /> Cartão de Crédito
                </button>
                <button onClick={() => setSelectedMethod('pix')} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all ${selectedMethod === 'pix' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                    <QrCode size={18} /> Pix
                </button>
                <button onClick={() => setSelectedMethod('multicaixa')} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all ${selectedMethod === 'multicaixa' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                    <Smartphone size={18} /> Multicaixa Express
                </button>
                <button onClick={() => setSelectedMethod('stripe')} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all ${selectedMethod === 'stripe' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                    <div className="font-bold italic">S</div> Stripe
                </button>
                <button onClick={() => setSelectedMethod('paypal')} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-all ${selectedMethod === 'paypal' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                    <Globe size={18} /> PayPal
                </button>
            </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-6 relative">
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-white">
                <X size={20} />
            </button>
            
            <div className="mb-6">
                <p className="text-sm text-slate-400">Você está assinando:</p>
                <div className="flex justify-between items-baseline mt-1">
                    <h2 className="text-2xl font-bold text-white">{planName}</h2>
                    <span className="text-xl font-semibold text-indigo-400">{price} <span className="text-sm text-slate-500">/mês</span></span>
                </div>
            </div>

            <div className="mb-8 min-h-[200px]">
                {renderPaymentContent()}
            </div>

            <button 
                onClick={handlePayment}
                disabled={processing}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-900/20 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
                {processing ? <Loader2 className="animate-spin" /> : 'Confirmar Pagamento'}
            </button>
            
            <p className="text-xs text-center text-slate-500 mt-4 flex items-center justify-center gap-1">
                <CheckCircle size={12} /> Pagamento 100% Seguro e Criptografado
            </p>
            </div>
        </>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;