import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area 
} from 'recharts';
import { 
  BrainCircuit, Zap, Target, ArrowUpRight, 
  Lightbulb, ShieldAlert, Sparkles, MapPin 
} from 'lucide-react';
import { motion } from 'motion/react';

const predictionData = [
  { month: 'May', current: 120, predicted: 125 },
  { month: 'Jun', current: 145, predicted: 155 },
  { month: 'Jul', current: 130, predicted: 160 },
  { month: 'Aug', current: 160, predicted: 185 },
  { month: 'Sep', current: 180, predicted: 210 },
  { month: 'Oct', current: null, predicted: 245 },
  { month: 'Nov', current: null, predicted: 280 },
  { month: 'Dec', current: null, predicted: 320 },
];

const StrategyCard = ({ icon: Icon, title, desc, tag, color }) => (
  <div className="bg-white dark:bg-gray-800 p-8 rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-sm space-y-4 hover:shadow-xl hover:-translate-y-1 transition-all">
    <div className={`${color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}>
      <Icon size={28} />
    </div>
    <div className="flex items-center space-x-2">
      <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-900 text-gray-500 rounded-lg text-[10px] font-black uppercase tracking-wider">{tag}</span>
    </div>
    <h3 className="text-xl font-black text-forest-dark dark:text-white">{title}</h3>
    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
      {desc}
    </p>
    <button className="flex items-center space-x-2 text-leaf-green font-black text-xs uppercase tracking-widest pt-4 group">
      <span>Implementation Guide</span>
      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
    </button>
  </div>
);

const AdminPredictions = () => {
  return (
    <div className="p-8 lg:p-12 max-w-[1600px] mx-auto w-full space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between items-start space-y-4 md:space-y-0 text-left">
        <div>
          <div className="flex items-center space-x-2 mb-1">
             <BrainCircuit className="text-leaf-green" size={20} />
             <p className="text-leaf-green font-bold uppercase tracking-widest text-xs">A.I. Predictive Engine</p>
          </div>
          <h1 className="text-4xl font-black text-forest-dark dark:text-white tracking-tight">Eco Forecasts 2024</h1>
        </div>
        <div className="bg-leaf-green/10 dark:bg-leaf-green/20 px-6 py-4 rounded-3xl border border-leaf-green/20 flex items-center space-x-4">
           <Zap className="text-leaf-green animate-pulse" size={24} />
           <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Model Status</p>
              <p className="text-sm font-black text-forest-dark dark:text-white">Active & Optimizing</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-10 rounded-[3.5rem] border border-gray-100 dark:border-white/5 shadow-sm space-y-10">
           <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-forest-dark dark:text-white">Carbon Credit Projections</h3>
                <p className="text-sm text-gray-400 font-bold">Six month automated impact simulation</p>
              </div>
              <div className="flex items-center space-x-4">
                 <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Historical</span>
                 </div>
                 <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-leaf-green rounded-full border-2 border-white shadow-sm"></div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">AI Forecasted</span>
                 </div>
              </div>
           </div>

           <div className="h-[450px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={predictionData}>
                    <defs>
                       <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                       </linearGradient>
                       <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis 
                       dataKey="month" 
                       axisLine={false} 
                       tickLine={false} 
                       tick={{ fontSize: 12, fontWeight: 700, fill: '#9ca3af' }}
                    />
                    <YAxis 
                       axisLine={false} 
                       tickLine={false} 
                       tick={{ fontSize: 12, fontWeight: 700, fill: '#9ca3af' }}
                    />
                    <Tooltip 
                       contentStyle={{ 
                          borderRadius: '24px', 
                          border: 'none', 
                          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                          padding: '20px' 
                       }}
                    />
                    <Area 
                       type="monotone" 
                       dataKey="predicted" 
                       stroke="#22c55e" 
                       strokeWidth={4}
                       fillOpacity={1} 
                       fill="url(#colorPredicted)" 
                    />
                    <Area 
                       type="monotone" 
                       dataKey="current" 
                       stroke="#3b82f6" 
                       strokeWidth={4}
                       fillOpacity={1} 
                       fill="url(#colorCurrent)" 
                    />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-forest-dark p-10 rounded-[3rem] text-white space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-leaf-green opacity-20 rotate-12">
                 <Sparkles size={80} />
              </div>
              <h3 className="text-2xl font-black italic relative z-10">AI Breakthrough</h3>
              <p className="text-gray-400 text-sm leading-relaxed relative z-10 font-medium">
                Our model identifies a <b>24%</b> potential increase in plastic recycling efficiency if current collection patterns hold through October.
              </p>
              <div className="bg-white/10 p-6 rounded-2xl border border-white/5 relative z-10">
                 <div className="flex items-center space-x-3 mb-2">
                    <MapPin size={16} className="text-leaf-green" />
                    <span className="text-xs font-black uppercase tracking-widest text-leaf-green">Priority Zone</span>
                 </div>
                 <p className="font-black text-lg">Central Metropolitan</p>
                 <p className="text-xs text-gray-400">High density plastic accumulation detected.</p>
              </div>
           </div>

           <div className="bg-white dark:bg-gray-800 p-8 rounded-[3rem] border border-leaf-green/10 dark:border-white/5">
              <div className="flex items-center space-x-3 mb-6">
                 <Target className="text-leaf-green" size={24} />
                 <h3 className="text-lg font-black text-forest-dark dark:text-white">Accuracy Score</h3>
              </div>
              <div className="flex items-end space-x-2">
                 <span className="text-5xl font-black text-forest-dark dark:text-white">98.4</span>
                 <span className="text-xl font-bold text-gray-400 pb-1">%</span>
              </div>
              <p className="text-xs text-gray-400 mt-2 font-bold uppercase tracking-widest">Model Confidence Rating</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
         <StrategyCard 
            icon={Lightbulb}
            title="Optimized Routes"
            desc="AI suggests rerouting collection vehicles through Sector B on Tuesdays to save 12% on fuel costs."
            tag="Logistics"
            color="bg-orange-500"
         />
         <StrategyCard 
            icon={ShieldAlert}
            title="Contamination Alert"
            desc="Waste batch #824 has a high contamination risk prediction. Recommend manual sorting at Facility D."
            tag="Risk Control"
            color="bg-red-500"
         />
         <StrategyCard 
            icon={Sparkles}
            title="Gamification Boost"
            desc="User participation predicted to drop by 4% in winter. Launch 'Snow Clean' challenge in November."
            tag="Retention"
            color="bg-blue-500"
         />
      </div>
    </div>
  );
};

export default AdminPredictions;
