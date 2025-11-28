import React, { useState } from 'react';
import { LayoutDashboard, PenTool, Image, Video, Users, FileText, X, Zap, LayoutTemplate, Globe, LogOut } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
  currentLanguage: string;
  setLanguage: (lang: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, toggleSidebar, currentLanguage, setLanguage, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'generator', label: 'Campanha Rápida', icon: <Zap size={20} /> },
    { id: 'landing', label: 'Páginas de Venda', icon: <LayoutTemplate size={20} /> },
    { id: 'copywriter', label: 'Copywriter Pro', icon: <FileText size={20} /> },
    { id: 'imagestudio', label: 'Estúdio Visual', icon: <Image size={20} /> },
    { id: 'videostudio', label: 'Estúdio de Vídeo', icon: <Video size={20} /> },
    { id: 'user', label: 'Minha Equipe', icon: <Users size={20} /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 z-20 bg-black/50 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleSidebar}
      />

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 z-30 h-full w-64 bg-slate-900 border-r border-slate-800 transition-transform duration-300 transform lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center gap-2 text-indigo-500">
            <Zap size={28} fill="currentColor" />
            <span className="text-xl font-bold text-white tracking-tight">AdGenius</span>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="mt-6 px-4 space-y-2 flex-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (window.innerWidth < 1024) toggleSidebar();
              }}
              className={`flex items-center w-full gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Language & User Footer */}
        <div className="w-full p-4 border-t border-slate-800 space-y-4 bg-slate-900">
          
          <div className="px-2">
            <p className="text-xs text-slate-500 mb-2 uppercase font-bold flex items-center gap-1"><Globe size={10}/> Idioma da Interface</p>
            <select 
                value={currentLanguage}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-300 py-2 px-2 focus:ring-1 focus:ring-indigo-500 outline-none"
            >
                <option value="PT">Português (Brasil)</option>
                <option value="EN">English</option>
                <option value="ES">Español</option>
                <option value="FR">Français</option>
                <option value="CN">中文 (Mandarim)</option>
            </select>
          </div>

          <div className="flex items-center justify-between px-2 pt-2 border-t border-slate-800/50">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg text-xs">
                AG
                </div>
                <div>
                <p className="text-sm font-medium text-white">AdGenius</p>
                <p className="text-[10px] text-slate-400">Enterprise</p>
                </div>
            </div>
            <button 
                onClick={onLogout}
                className="p-2 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                title="Sair da conta"
            >
                <LogOut size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;