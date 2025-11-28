import React, { useState } from 'react';
import { generateCustomImage } from '../services/geminiService';
import { Image as ImageIcon, Sparkles, Loader2, Download, Maximize2 } from 'lucide-react';

const ImageStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [style, setStyle] = useState('Fotorealista');

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const fullPrompt = `${prompt}. Estilo: ${style}. Alta resolução, iluminação profissional de estúdio.`;
      const result = await generateCustomImage(fullPrompt);
      setImage(result);
    } catch (e) {
      console.error(e);
      alert("Erro ao gerar imagem");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full pb-20 flex flex-col lg:flex-row gap-6">
       <div className="lg:w-1/3 space-y-6">
         <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-pink-500/20 rounded-lg text-pink-400">
                    <ImageIcon size={24} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white">Estúdio Visual</h2>
                    <p className="text-xs text-slate-400">Crie ativos visuais únicos para seus anúncios.</p>
                </div>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Descreva a Imagem</label>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        rows={5}
                        placeholder="Ex: Um tênis de corrida neon flutuando sobre uma poça de água urbana, luzes de cidade ao fundo, cyberpunk..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-pink-500 outline-none resize-none"
                    />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Estilo Artístico</label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-white focus:ring-2 focus:ring-pink-500 outline-none"
                  >
                    <option>Fotorealista</option>
                    <option>3D Render</option>
                    <option>Minimalista</option>
                    <option>Cyberpunk</option>
                    <option>Ilustração Digital</option>
                    <option>Cinemático</option>
                  </select>
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={loading || !prompt}
                    className="w-full bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-pink-900/20 disabled:opacity-50 mt-4"
                >
                    {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                    Gerar Criativo
                </button>
            </div>
         </div>
       </div>

       <div className="lg:w-2/3 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center relative overflow-hidden min-h-[400px]">
          {loading ? (
              <div className="text-center">
                  <Loader2 size={48} className="animate-spin text-pink-500 mx-auto mb-4" />
                  <p className="text-slate-400">Renderizando pixels...</p>
              </div>
          ) : image ? (
              <div className="relative w-full h-full flex items-center justify-center bg-black">
                  <img src={image} alt="Generated" className="max-h-full max-w-full object-contain" />
                  <div className="absolute top-4 right-4 flex gap-2">
                      <a href={image} download="ad-creative.png" className="p-2 bg-slate-900/80 text-white rounded-lg hover:bg-slate-800 backdrop-blur-sm">
                          <Download size={20} />
                      </a>
                  </div>
              </div>
          ) : (
              <div className="text-center opacity-30">
                  <ImageIcon size={64} className="mx-auto mb-4 text-slate-500" />
                  <p className="text-lg text-slate-400">Seu preview aparecerá aqui</p>
              </div>
          )}
       </div>
    </div>
  );
};

export default ImageStudio;
