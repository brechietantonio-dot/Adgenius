import React, { useState } from 'react';
import { generateLandingPageHtml } from '../services/geminiService';
import { LayoutTemplate, Code, Eye, Sparkles, Loader2, Copy, Check, Download, Globe } from 'lucide-react';
import { Language } from '../types';

const LandingPageBuilder: React.FC = () => {
  const [formData, setFormData] = useState({
    productName: '',
    valueProposition: '',
    benefits: '',
    targetAudience: '',
    tone: 'Persuasivo',
    language: Language.PT
  });
  
  const [generatedHtml, setGeneratedHtml] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = async () => {
    if (!formData.productName || !formData.valueProposition) return;
    setIsLoading(true);
    try {
      const html = await generateLandingPageHtml(formData);
      setGeneratedHtml(html);
    } catch (e) {
      console.error(e);
      alert("Erro ao gerar landing page.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedHtml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full pb-20 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Panel */}
        <div className="lg:col-span-4 space-y-6 overflow-y-auto">
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-6">
                    <div className="p-2 bg-teal-500/20 rounded-lg text-teal-400">
                        <LayoutTemplate size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">Criador de LP</h2>
                        <p className="text-xs text-slate-400">Gere páginas de alta conversão instantaneamente.</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Nome do Produto</label>
                        <input
                            type="text"
                            name="productName"
                            value={formData.productName}
                            onChange={handleInputChange}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                            placeholder="Ex: Curso Masterclass AI"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Proposta de Valor (Headline)</label>
                        <input
                            type="text"
                            name="valueProposition"
                            value={formData.valueProposition}
                            onChange={handleInputChange}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                            placeholder="A promessa principal..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Benefícios Chave</label>
                        <textarea
                            name="benefits"
                            value={formData.benefits}
                            onChange={handleInputChange}
                            rows={4}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-teal-500 outline-none resize-none"
                            placeholder="Liste 3-5 benefícios principais..."
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-sm font-medium text-slate-300 mb-1">Idioma</label>
                             <div className="relative">
                                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                                <select
                                    name="language"
                                    value={formData.language}
                                    onChange={handleInputChange}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-2 py-2.5 text-white focus:ring-2 focus:ring-teal-500 outline-none text-sm"
                                >
                                    {Object.values(Language).map(l => (
                                        <option key={l} value={l}>{l}</option>
                                    ))}
                                </select>
                             </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Tom de Voz</label>
                            <select
                                name="tone"
                                value={formData.tone}
                                onChange={handleInputChange}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-teal-500 outline-none text-sm"
                            >
                                <option>Persuasivo</option>
                                <option>Urgente</option>
                                <option>Profissional</option>
                                <option>Minimalista</option>
                                <option>Agressivo</option>
                            </select>
                        </div>
                    </div>

                     <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Público Alvo</label>
                        <input
                            type="text"
                            name="targetAudience"
                            value={formData.targetAudience}
                            onChange={handleInputChange}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-teal-500 outline-none"
                            placeholder="Para quem é isso?"
                        />
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={isLoading || !formData.productName}
                        className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-900/20 disabled:opacity-50 mt-2"
                    >
                        {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                        Gerar Página HTML
                    </button>
                </div>
            </div>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-8 flex flex-col h-[800px] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="bg-slate-900/90 border-b border-slate-800 p-3 flex justify-between items-center backdrop-blur-sm">
                 <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
                    <button 
                        onClick={() => setViewMode('preview')}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all ${viewMode === 'preview' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                    >
                        <Eye size={14} /> Preview
                    </button>
                    <button 
                        onClick={() => setViewMode('code')}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all ${viewMode === 'code' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                    >
                        <Code size={14} /> Código HTML
                    </button>
                 </div>
                 
                 {generatedHtml && (
                     <div className="flex gap-2">
                        <button 
                            onClick={handleCopyCode}
                            className="p-2 text-slate-400 hover:text-white bg-slate-800 border border-slate-700 rounded-lg transition-colors"
                            title="Copiar Código"
                        >
                            {copied ? <Check size={16} className="text-green-500"/> : <Copy size={16}/>}
                        </button>
                        <a 
                            href={`data:text/html;charset=utf-8,${encodeURIComponent(generatedHtml)}`}
                            download="landing-page.html"
                            className="p-2 text-slate-400 hover:text-white bg-slate-800 border border-slate-700 rounded-lg transition-colors"
                            title="Download HTML"
                        >
                            <Download size={16} />
                        </a>
                     </div>
                 )}
            </div>

            <div className="flex-1 bg-white overflow-hidden relative">
                {isLoading ? (
                    <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center z-10">
                        <Loader2 size={48} className="text-teal-500 animate-spin mb-4" />
                        <p className="text-slate-300 font-medium">Arquitetando sua página de vendas...</p>
                        <p className="text-slate-500 text-sm mt-2">Escrevendo copy e estilizando layout</p>
                    </div>
                ) : !generatedHtml ? (
                     <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center text-slate-600">
                        <LayoutTemplate size={64} className="mb-4 opacity-20" />
                        <p className="text-lg font-medium">Seu preview aparecerá aqui</p>
                    </div>
                ) : viewMode === 'preview' ? (
                    <div className="w-full h-full overflow-y-auto bg-slate-900 custom-scrollbar">
                         {/* We use a secure method to render HTML string or just dangerouslySetInnerHTML for this internal tool demo */}
                         <div dangerouslySetInnerHTML={{ __html: generatedHtml }} />
                    </div>
                ) : (
                    <div className="w-full h-full overflow-y-auto bg-[#0d1117] p-4">
                        <pre className="text-xs text-slate-300 font-mono whitespace-pre-wrap break-all">
                            {generatedHtml}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default LandingPageBuilder;