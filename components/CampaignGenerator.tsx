import React, { useState } from 'react';
import { CampaignInput, Platform, Tone, GeneratedAd, Language } from '../types';
import { generateAdCopy, generateAdImage } from '../services/geminiService';
import AdPreview from './AdPreview';
import { Wand2, Loader2, Sparkles, Copy, Check, AlertCircle, Globe } from 'lucide-react';

const CampaignGenerator: React.FC = () => {
  const [input, setInput] = useState<CampaignInput>({
    productName: '',
    description: '',
    targetAudience: '',
    tone: Tone.PROFESSIONAL,
    platforms: [Platform.FACEBOOK], // Default
    language: Language.PT
  });

  const [generatedAds, setGeneratedAds] = useState<GeneratedAd[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState<string | null>(null); // ID of ad generating image
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInput(prev => ({ ...prev, [name]: value }));
  };

  const togglePlatform = (platform: Platform) => {
    setInput(prev => {
      const current = prev.platforms;
      if (current.includes(platform)) {
        return { ...prev, platforms: current.filter(p => p !== platform) };
      } else {
        return { ...prev, platforms: [...current, platform] };
      }
    });
  };

  const handleGenerate = async () => {
    if (!input.productName || !input.description || input.platforms.length === 0) {
      setError("Por favor, preencha todos os campos obrigatórios e selecione pelo menos uma plataforma.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedAds([]);

    try {
      const promises = input.platforms.map(async (platform) => {
        const content = await generateAdCopy(input, platform);
        return {
          id: crypto.randomUUID(),
          platform,
          content,
          timestamp: Date.now()
        } as GeneratedAd;
      });

      const results = await Promise.all(promises);
      setGeneratedAds(results);
    } catch (err) {
      setError("Falha ao gerar anúncios. Verifique sua API Key ou tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateImage = async (ad: GeneratedAd) => {
    setIsGeneratingImage(ad.id);
    try {
      const imageUrl = await generateAdImage(input, ad.content);
      setGeneratedAds(prev => prev.map(item => 
        item.id === ad.id ? { ...item, imageUrl } : item
      ));
    } catch (err) {
      console.error("Image gen failed", err);
      // Optional: Show toast error
    } finally {
      setIsGeneratingImage(null);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
      {/* Input Section */}
      <div className="lg:col-span-4 space-y-6 overflow-y-auto pr-2 pb-20">
        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Wand2 className="text-indigo-400" /> Detalhes da Campanha
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Produto / Serviço</label>
              <input
                type="text"
                name="productName"
                value={input.productName}
                onChange={handleInputChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="Ex: Tênis de Corrida Velocity"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Descrição</label>
              <textarea
                name="description"
                value={input.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
                placeholder="Descreva as principais características, benefícios e oferta..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Idioma de Saída</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                    <select
                        name="language"
                        value={input.language}
                        onChange={handleInputChange}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-2 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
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
                    value={input.tone}
                    onChange={handleInputChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                  >
                    {Object.values(Tone).map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Público Alvo</label>
              <input
                type="text"
                name="targetAudience"
                value={input.targetAudience}
                onChange={handleInputChange}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                placeholder="Ex: Jovens adultos, 18-30, interessados em fitness"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Plataformas</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(Platform).map(p => (
                  <button
                    key={p}
                    onClick={() => togglePlatform(p)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                      input.platforms.includes(p)
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-900/30 border border-red-800 rounded-lg flex items-start gap-2 text-red-200 text-sm">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-900/30 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <><Loader2 className="animate-spin" /> Criando Mágica...</>
              ) : (
                <><Sparkles /> Gerar Campanhas</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="lg:col-span-8 overflow-y-auto pb-20">
        {generatedAds.length === 0 ? (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-900/30">
            <Wand2 size={48} className="mb-4 opacity-20" />
            <p className="text-lg">Preencha os detalhes e clique em Gerar</p>
            <p className="text-sm opacity-60">Sua pré-visualização aparecerá aqui</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {generatedAds.map((ad) => (
              <div key={ad.id} className="flex flex-col gap-4 bg-slate-800/40 p-5 rounded-2xl border border-slate-700/50">
                <div className="flex justify-between items-center">
                    <span className="text-indigo-400 font-semibold text-sm uppercase tracking-wider">{ad.platform}</span>
                    <button 
                        onClick={() => copyToClipboard(`${ad.content.headline}\n\n${ad.content.primaryText}`, ad.id)}
                        className="text-slate-400 hover:text-white transition-colors"
                        title="Copiar Texto"
                    >
                        {copiedId === ad.id ? <Check size={18} className="text-green-500"/> : <Copy size={18} />}
                    </button>
                </div>
                
                {/* Visual Preview */}
                <div className="flex-grow">
                    <AdPreview ad={ad} />
                </div>

                {/* AI Explanation & Controls */}
                <div className="space-y-3 pt-3 border-t border-slate-700/50">
                    <div className="text-xs text-slate-400 italic">
                        <span className="font-semibold text-indigo-400">AI Insight:</span> {ad.content.explanation}
                    </div>
                    
                    {!ad.imageUrl && ad.platform !== Platform.GOOGLE_SEARCH && (
                        <button
                            onClick={() => handleGenerateImage(ad)}
                            disabled={isGeneratingImage === ad.id}
                            className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                        >
                            {isGeneratingImage === ad.id ? <Loader2 className="animate-spin" size={14}/> : <Sparkles size={14}/>}
                            Gerar Imagem com IA
                        </button>
                    )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignGenerator;