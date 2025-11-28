import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid } from 'recharts';
import { TrendingUp, Users, MousePointerClick, DollarSign, ArrowUpRight, ArrowDownRight, Calendar, LayoutTemplate, Zap, Video } from 'lucide-react';

interface DashboardProps {
    setActiveTab: (tab: string) => void;
}

const StatCard = ({ title, value, change, isPositive, icon }: any) => (
  <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm hover:border-slate-600 transition-all cursor-default">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 shadow-inner shadow-indigo-500/10">
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full border ${isPositive ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
        {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {change}
      </div>
    </div>
    <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ setActiveTab }) => {
  const [timeRange, setTimeRange] = useState('7d');

  // Mock Data Generators based on Time Range
  const generateData = (days: number) => {
    return Array.from({ length: days }).map((_, i) => ({
      name: `Dia ${i + 1}`,
      clicks: Math.floor(Math.random() * 5000) + 1000,
      conv: Math.floor(Math.random() * 1500) + 200,
      cost: Math.floor(Math.random() * 800) + 100,
    }));
  };

  const chartData = useMemo(() => {
    switch(timeRange) {
        case '30d': return generateData(30);
        case '90d': return generateData(12); // Simulated as weeks for simplicity visual
        default: return generateData(7);
    }
  }, [timeRange]);

  const stats = useMemo(() => {
     // Simulate changing stats based on period
     if (timeRange === '7d') return { imp: '2.4M', clk: '142.3K', conv: '24.5K', cost: 'R$ 12.4K' };
     if (timeRange === '30d') return { imp: '8.1M', clk: '512.8K', conv: '89.2K', cost: 'R$ 48.1K' };
     return { imp: '24.5M', clk: '1.8M', conv: '340K', cost: 'R$ 152K' };
  }, [timeRange]);

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-500">
      
      {/* Top Bar with Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h2 className="text-xl font-bold text-white">Performance Geral</h2>
            <p className="text-slate-400 text-sm">Acompanhe suas métricas em tempo real.</p>
        </div>
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-700">
            {['7d', '30d', '90d'].map((range) => (
                <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                        timeRange === range 
                        ? 'bg-indigo-600 text-white shadow' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                >
                    {range === '90d' ? '3 Meses' : range === '30d' ? '30 Dias' : '7 Dias'}
                </button>
            ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Impressões Totais" value={stats.imp} change="+12.5%" isPositive={true} icon={<TrendingUp size={20} />} />
        <StatCard title="Cliques (CTR)" value={stats.clk} change="+8.2%" isPositive={true} icon={<MousePointerClick size={20} />} />
        <StatCard title="Conversões" value={stats.conv} change="-2.4%" isPositive={false} icon={<Users size={20} />} />
        <StatCard title="Gasto Total" value={stats.cost} change="+4.1%" isPositive={true} icon={<DollarSign size={20} />} />
      </div>

      {/* Quick Actions - New Request */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <button 
            onClick={() => setActiveTab('landing')}
            className="group relative overflow-hidden bg-gradient-to-br from-indigo-900 to-slate-900 p-6 rounded-2xl border border-indigo-500/30 hover:border-indigo-500 transition-all text-left"
         >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <LayoutTemplate size={80} />
            </div>
            <div className="relative z-10">
                <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white mb-4 shadow-lg shadow-indigo-900/50 group-hover:scale-110 transition-transform">
                    <LayoutTemplate size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">Criar Página de Venda</h3>
                <p className="text-xs text-indigo-200">Gere uma landing page completa com HTML + Tailwind em segundos.</p>
            </div>
         </button>

         <button 
            onClick={() => setActiveTab('generator')}
            className="group relative overflow-hidden bg-gradient-to-br from-purple-900 to-slate-900 p-6 rounded-2xl border border-purple-500/30 hover:border-purple-500 transition-all text-left"
         >
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Zap size={80} />
            </div>
            <div className="relative z-10">
                <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white mb-4 shadow-lg shadow-purple-900/50 group-hover:scale-110 transition-transform">
                    <Zap size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">Campanha Rápida</h3>
                <p className="text-xs text-purple-200">Gere copys para múltiplas redes sociais simultaneamente.</p>
            </div>
         </button>

         <button 
            onClick={() => setActiveTab('videostudio')}
            className="group relative overflow-hidden bg-gradient-to-br from-orange-900 to-slate-900 p-6 rounded-2xl border border-orange-500/30 hover:border-orange-500 transition-all text-left"
         >
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Video size={80} />
            </div>
            <div className="relative z-10">
                <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center text-white mb-4 shadow-lg shadow-orange-900/50 group-hover:scale-110 transition-transform">
                    <Video size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">Criar Vídeo (Veo)</h3>
                <p className="text-xs text-orange-200">Produza vídeos de alta qualidade com IA generativa.</p>
            </div>
         </button>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Calendar size={18} className="text-slate-400"/> Performance de Tráfego
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorClick" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value/1000}k`} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#818cf8' }}
                />
                <Area type="monotone" dataKey="clicks" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorClick)" animationDuration={1000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
             <TrendingUp size={18} className="text-slate-400"/> Conversão vs Meta
          </h3>
           <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                    cursor={{fill: '#334155', opacity: 0.2}}
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="conv" fill="#818cf8" radius={[4, 4, 0, 0]} animationDuration={1000} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
