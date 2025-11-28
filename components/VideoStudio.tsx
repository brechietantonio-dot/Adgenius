import React, { useState, useEffect } from 'react';
import { generateMarketingVideo } from '../services/geminiService';
import { Video, Film, Loader2, PlayCircle, KeyRound, AlertTriangle } from 'lucide-react';

const VideoStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    if ((window as any).aistudio) {
        const has = await (window as any).aistudio.hasSelectedApiKey();
        setHasKey(has);
    }
  };

  const handleSelectKey = async () => {
    if ((window as any).aistudio) {
        await (window as any).aistudio.openSelectKey();
        setHasKey(true); // Assume success per strict guidelines instructions
    }
  };

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setVideoUrl(null);

    try {
      // Ensure we have a fresh client/key context right before calling
      const url = await generateMarketingVideo(prompt, aspectRatio);
      setVideoUrl(url);
    } catch (e) {
      console.error("Video gen error", e);
      // If error suggests key issues (404 entity not found often maps to project issues), prompt again
      if (e instanceof Error && e.message.includes('not found')) {
          setHasKey(false);
          alert("Por favor, selecione uma chave de API válida com faturamento habilitado.");
      } else {
          alert("Erro ao gerar vídeo. A geração de vídeo pode demorar alguns minutos.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-full pb-20 flex flex-col lg:flex-row gap-6">
      <div className="lg:w-1/3 space-y-6">
        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-orange-500/20 rounded-lg text-orange-400">
                    <Video size={24} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white">Estúdio Veo</h2>
                    <p className="text-xs text-slate-400">Geração de vídeo de alta fidelidade com IA.</p>
                </div>
            </div>

            {!hasKey ? (
                <div className="bg-orange-900/20 border border-orange-800 p-4 rounded-xl text-center space-y-3">
                    <div className="flex justify-center text-orange-400"><KeyRound size={32} /></div>
                    <h3 className="text-white font-medium">Chave de API Necessária</h3>
                    <p className="text-xs text-slate-400">Para usar o modelo Veo, você precisa selecionar um projeto com faturamento ativado.</p>
                    <button 
                        onClick={handleSelectKey}
                        className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-sm font-bold transition-colors"
                    >
                        Selecionar Chave
                    </button>
                    <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="block text-xs text-orange-400 underline mt-2">
                        Saiba mais sobre faturamento
                    </a>
                </div>
            ) : (
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Prompt do Vídeo</label>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            rows={5}
                            placeholder="Ex: Drone view sobrevoando uma montanha com neblina ao amanhecer, cinematográfico, 4k..."
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 outline-none resize-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Formato</label>
                        <div className="flex gap-2">
                            <button 
                                onClick={() => setAspectRatio('16:9')}
                                className={`flex-1 py-2 rounded-lg border text-sm transition-all ${aspectRatio === '16:9' ? 'bg-orange-600 border-orange-500 text-white' : 'bg-slate-900 border-slate-700 text-slate-400'}`}
                            >
                                16:9 (Youtube)
                            </button>
                            <button 
                                onClick={() => setAspectRatio('9:16')}
                                className={`flex-1 py-2 rounded-lg border text-sm transition-all ${aspectRatio === '9:16' ? 'bg-orange-600 border-orange-500 text-white' : 'bg-slate-900 border-slate-700 text-slate-400'}`}
                            >
                                9:16 (Stories)
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating || !prompt}
                        className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-900/20 disabled:opacity-50 mt-4"
                    >
                        {isGenerating ? <Loader2 className="animate-spin" /> : <Film />}
                        Gerar Vídeo
                    </button>
                    {isGenerating && (
                        <p className="text-xs text-center text-slate-400 animate-pulse">Isso pode levar alguns minutos...</p>
                    )}
                </div>
            )}
        </div>
      </div>

      <div className="lg:w-2/3 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center relative overflow-hidden min-h-[400px]">
        {isGenerating ? (
            <div className="flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-slate-700 border-t-orange-500 rounded-full animate-spin mb-4"></div>
                <p className="text-slate-300 font-medium">Criando Cena...</p>
                <p className="text-slate-500 text-sm mt-1">Modelo Veo trabalhando</p>
            </div>
        ) : videoUrl ? (
            <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className="max-h-full max-w-full rounded-lg shadow-2xl"
            />
        ) : (
            <div className="text-center opacity-30">
                <Video size={64} className="mx-auto mb-4 text-slate-500" />
                <p className="text-lg text-slate-400">Seu vídeo aparecerá aqui</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default VideoStudio;