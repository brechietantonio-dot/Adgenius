import React from 'react';
import { Platform, GeneratedAd } from '../types';
import { ThumbsUp, MessageCircle, Share2, MoreHorizontal, Globe, Heart, Bookmark } from 'lucide-react';

interface AdPreviewProps {
  ad: GeneratedAd;
}

const AdPreview: React.FC<AdPreviewProps> = ({ ad }) => {
  const { platform, content, imageUrl } = ad;

  // Render Facebook Style
  if (platform === Platform.FACEBOOK) {
    return (
      <div className="bg-white text-slate-900 rounded-lg overflow-hidden shadow-sm border border-gray-200 max-w-md mx-auto font-sans">
        <div className="p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                <img src="https://picsum.photos/40/40" alt="Logo" />
            </div>
            <div>
              <p className="font-semibold text-sm leading-tight">Sua Marca</p>
              <p className="text-xs text-gray-500 flex items-center gap-1">Patrocinado <Globe size={10} /></p>
            </div>
          </div>
          <MoreHorizontal size={20} className="text-gray-500" />
        </div>
        
        <div className="px-3 pb-2 text-sm text-gray-800 whitespace-pre-wrap">
          {content.primaryText}
        </div>

        <div className="bg-gray-100 aspect-square w-full relative flex items-center justify-center overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl} alt="Ad Visual" className="w-full h-full object-cover" />
          ) : (
            <div className="text-gray-400 text-sm">Imagem do Anúncio</div>
          )}
        </div>

        <div className="bg-gray-50 p-3 border-t border-gray-100 flex items-center justify-between">
            <div>
                <p className="text-xs text-gray-500 uppercase font-medium">EMPRESA.COM</p>
                <p className="font-bold text-base leading-tight truncate w-64">{content.headline}</p>
            </div>
            <button className="bg-gray-200 hover:bg-gray-300 text-black px-4 py-1.5 rounded text-sm font-semibold transition-colors">
                {content.callToAction}
            </button>
        </div>

        <div className="px-3 py-2 border-t border-gray-100 flex items-center justify-between text-gray-500">
            <div className="flex gap-4">
                <button className="flex items-center gap-1 hover:text-gray-700"><ThumbsUp size={18} /> <span className="text-xs font-medium">Curtir</span></button>
                <button className="flex items-center gap-1 hover:text-gray-700"><MessageCircle size={18} /> <span className="text-xs font-medium">Comentar</span></button>
                <button className="flex items-center gap-1 hover:text-gray-700"><Share2 size={18} /> <span className="text-xs font-medium">Compartilhar</span></button>
            </div>
        </div>
      </div>
    );
  }

  // Render Instagram Style
  if (platform === Platform.INSTAGRAM) {
    return (
      <div className="bg-white text-slate-900 rounded-xl overflow-hidden shadow-sm border border-gray-200 max-w-sm mx-auto font-sans">
        <div className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-purple-600 p-[2px]">
                    <div className="w-full h-full bg-white rounded-full p-[2px]">
                         <img src="https://picsum.photos/32/32" className="rounded-full w-full h-full object-cover" alt="Profile"/>
                    </div>
                </div>
                <div>
                    <p className="text-sm font-semibold">sua_marca</p>
                    <p className="text-xs text-gray-500">Patrocinado</p>
                </div>
            </div>
            <MoreHorizontal size={20} className="text-gray-800" />
        </div>

        <div className="bg-gray-100 aspect-square w-full relative overflow-hidden">
            {imageUrl ? (
            <img src={imageUrl} alt="Ad Visual" className="w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">Imagem</div>
          )}
        </div>

        <div className="p-3 bg-blue-50 flex items-center justify-between border-b border-gray-100">
            <span className="text-sm font-medium text-blue-900">Saiba mais</span>
            <span className="text-blue-900 text-xs font-bold">{'>'}</span>
        </div>

        <div className="p-3">
            <div className="flex items-center justify-between mb-3">
                <div className="flex gap-4 text-gray-800">
                    <Heart size={24} />
                    <MessageCircle size={24} />
                    <Share2 size={24} />
                </div>
                <Bookmark size={24} className="text-gray-800" />
            </div>
            <p className="text-sm">
                <span className="font-semibold mr-2">sua_marca</span>
                {content.primaryText.length > 100 ? content.primaryText.substring(0, 100) + "..." : content.primaryText}
            </p>
             <div className="mt-2 text-xs text-blue-800">
                {content.hashtags?.map(tag => tag.startsWith('#') ? tag : `#${tag}`).join(' ')}
            </div>
        </div>
      </div>
    );
  }

  // Render Google Search Style
  if (platform === Platform.GOOGLE_SEARCH) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 max-w-xl mx-auto font-sans">
        <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-black text-xs">Patrocinado</span>
            <MoreHorizontal size={14} className="text-gray-500" />
        </div>
        <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
                <img src="https://picsum.photos/24/24" alt="Icon" />
            </div>
            <div className="flex flex-col">
                <span className="text-xs text-gray-700">suaempresa.com</span>
                <span className="text-xs text-blue-800 break-all">https://www.suaempresa.com/produtos</span>
            </div>
        </div>
        <h3 className="text-xl text-blue-800 hover:underline cursor-pointer mb-1">
            {content.headline}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">
            {content.primaryText}
        </p>
        <div className="mt-2 flex gap-2">
            <span className="text-xs text-gray-500 font-medium border border-gray-300 rounded-full px-2 py-0.5">Promoção</span>
            <span className="text-xs text-gray-500 font-medium border border-gray-300 rounded-full px-2 py-0.5">Catálogo</span>
        </div>
      </div>
    );
  }

  // Default / LinkedIn / Other
  return (
    <div className="bg-white text-slate-800 p-4 rounded-lg shadow border border-gray-200">
      <div className="border-b pb-2 mb-2 font-bold text-gray-500 uppercase text-xs">{platform} Preview</div>
      <h3 className="text-lg font-bold mb-2">{content.headline}</h3>
      <p className="text-sm mb-4 whitespace-pre-wrap">{content.primaryText}</p>
      {imageUrl && <img src={imageUrl} alt="Ad" className="w-full h-48 object-cover rounded mb-3" />}
      <div className="flex justify-between items-center mt-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium">{content.callToAction}</button>
        <div className="text-xs text-gray-500">{content.hashtags?.join(' ')}</div>
      </div>
    </div>
  );
};

export default AdPreview;