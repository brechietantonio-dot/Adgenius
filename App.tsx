import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CampaignGenerator from './components/CampaignGenerator';
import Copywriter from './components/Copywriter';
import ImageStudio from './components/ImageStudio';
import VideoStudio from './components/VideoStudio';
import UserProfile from './components/UserProfile';
import LandingPageBuilder from './components/LandingPageBuilder';
import AuthScreen from './components/AuthScreen';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('PT');

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard'); // Reset tab for next login
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'generator':
        return <CampaignGenerator />;
      case 'landing':
        return <LandingPageBuilder />;
      case 'copywriter':
        return <Copywriter />;
      case 'imagestudio':
        return <ImageStudio />;
      case 'videostudio':
        return <VideoStudio />;
      case 'user':
        return <UserProfile onLogout={handleLogout} />;
      case 'analytics':
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500">
            <p className="text-xl font-medium">Em breve: Analytics Avançado</p>
            <p className="text-sm">Estamos conectando com as APIs das plataformas.</p>
          </div>
        );
      case 'settings':
         return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500">
            <p className="text-xl font-medium">Configurações</p>
            <p className="text-sm">Gerencie sua API Key e preferências de conta.</p>
          </div>
        );
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  const getTitle = () => {
    switch(activeTab) {
        case 'dashboard': return 'Visão Geral';
        case 'generator': return 'Campanha Rápida';
        case 'landing': return 'Páginas de Venda';
        case 'copywriter': return 'Copywriter Pro';
        case 'imagestudio': return 'Estúdio Visual';
        case 'videostudio': return 'Estúdio Veo';
        case 'user': return 'Minha Equipe';
        default: return 'AdGenius';
    }
  }

  if (!isAuthenticated) {
    return <AuthScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500 selection:text-white">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
        currentLanguage={currentLanguage}
        setLanguage={setCurrentLanguage}
        onLogout={handleLogout}
      />
      
      <div className="lg:ml-64 flex flex-col min-h-screen transition-all duration-300">
        <Header toggleSidebar={toggleSidebar} title={getTitle()} />
        
        <main className="flex-1 p-6 overflow-hidden">
          <div className="max-w-7xl mx-auto h-full">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;