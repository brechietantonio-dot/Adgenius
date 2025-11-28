import React, { useState } from 'react';
import { CopyFramework, Language } from '../types';
import { generateAdvancedCopy } from '../services/geminiService';
import { PenTool, Copy, Check, Sparkles, Loader2, AlignLeft, Globe } from 'lucide-react';

const Copywriter: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [details, setDetails] = useState('');
  const [framework, setFramework] = useState<CopyFramework>(CopyFramework.AIDA);
  const [tone, setTone] = useState('Persuasivo');
  const [language, setLanguage] = useState<string>(Language.PT);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const text = await generateAdvancedCopy(topic, framework, tone, details, language);
      setResult(text);
    } catch (e) {
      console.error(e);
      setResult("Erro ao gerar o copy. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full pb-20">
      <div className="space-y-6">
        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                <PenTool size={24} />
            </div>
            <div>
                <h2 className="text-xl font-bold text-white">Copywriter Pro</h2>
                <p className="text-xs text-slate-400">Gere textos persuasivos com frameworks comprovados.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Tópico Principal</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ex: Lançamento de Curso de Inglês"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Detalhes do Produto/Oferta</label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={4}
                placeholder="Benefícios, preço, garantia, público-alvo..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Framework</label>
                  <select
                    value={framework}
                    onChange={(e) => setFramework(e.target.value as CopyFramework)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                  >
                    {Object.values(CopyFramework).map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Tom de Voz</label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                  >
                    <option>Persuasivo</option>
                    <option>Profissional</option>
                    <option>Amigável</option>
                    <option>Urgente</option>
                    <option>Luxuoso</option>
                  </select>
                </div>
            </div>

            <div>
               <label className="block text-sm font-medium text-slate-300 mb-1">Idioma de Saída</label>
               <div className="relative">
                 <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                 <select
                     value={language}
                     onChange={(e) => setLanguage(e.target.value)}
                     className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-2 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                 >
                     {Object.values(Language).map(l => (
                         <option key={l} value={l}>{l}</option>
                     ))}
                 </select>
               </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !topic}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-900/20 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
              Escrever Copy
            </button>
          </div>
        </div>
      </div>

      <div className="h-full">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl h-full flex flex-col overflow-hidden relative shadow-inner shadow-black/50">
            <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                    <AlignLeft size={16} /> Resultado
                </h3>
                {result && (
                    <button 
                        onClick={handleCopy}
                        className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-xs bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700"
                    >
                        {copied ? <><Check size={14} className="text-green-500"/> Copiado</> : <><Copy size={14}/> Copiar</>}
                    </button>
                )}
            </div>
            <div className="p-6 overflow-y-auto flex-1 font-mono text-sm leading-relaxed text-slate-300 whitespace-pre-wrap">
                {loading ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-3">
                        <Loader2 size={32} className="animate-spin text-indigo-500" />
                        <p>Analisando padrões de conversão...</p>
                    </div>
                ) : result ? (
                    result
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600 opacity-40">
                        <PenTool size={48} className="mb-4" />
                        <p>Seu texto aparecerá aqui</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Copywriter;