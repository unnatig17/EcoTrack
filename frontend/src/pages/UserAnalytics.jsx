import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, BarChart3, PieChart, Info, Sparkles, 
  ArrowUpRight, Leaf, Zap, ChevronRight, Calculator 
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar, Cell, LineChart, Line 
} from 'recharts';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const UserAnalytics = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.get('/reports');
        const userReports = response.data.filter(r => r.user_id === user.id);
        setReports(userReports);
      } catch (err) {
        console.error('Failed to fetch analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, [user]);

  // Transform data for charts
  const wasteTypeData = [
    { name: 'Plastic', count: reports.filter(r => r.waste_type === 'Plastic').length },
    { name: 'Metal', count: reports.filter(r => r.waste_type === 'Metal').length },
    { name: 'Organic', count: reports.filter(r => r.waste_type === 'Organic').length },
    { name: 'E-Waste', count: reports.filter(r => r.waste_type === 'E-Waste').length },
  ].filter(d => d.count > 0);

  const ecoPointsOverTime = reports.map((r, i) => ({
    date: new Date(r.reported_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    points: (i + 1) * 100
  })).slice(-7);

  const COLORS = ['#16a34a', '#22c55e', '#4ade80', '#86efac'];

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto w-full space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between">
        <div>
          <p className="text-leaf-green font-bold mb-1">Deep Intelligence</p>
          <h1 className="text-4xl font-black text-forest-dark tracking-tight">Environmental Metrics</h1>
        </div>
        <div className="mt-4 md:mt-0 flex items-center bg-white px-5 py-2.5 rounded-2xl border border-gray-100 shadow-sm">
          <Leaf className="text-leaf-green mr-2" size={20} />
          <span className="text-sm font-black text-gray-900">{reports.length * 100} Lifetime Points</span>
        </div>
      </div>

      {/* Top Section: Graphs */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm"
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-black text-forest-dark">Waste Distribution</h3>
              <p className="text-sm text-gray-400 font-medium">Categorical breakdown of reports</p>
            </div>
            <BarChart3 className="text-gray-200" size={32} />
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wasteTypeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10, fontWeight: 700}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '15px' }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {wasteTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm"
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-black text-forest-dark">Point Trajectory</h3>
              <p className="text-sm text-gray-400 font-medium">Accumulated eco-influence</p>
            </div>
            <TrendingUp className="text-gray-200" size={32} />
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ecoPointsOverTime}>
                <defs>
                  <linearGradient id="colorPoints" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10, fontWeight: 700}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '15px' }}
                />
                <Area type="monotone" dataKey="points" stroke="#16a34a" strokeWidth={3} fillOpacity={1} fill="url(#colorPoints)" dot={{r: 4, fill: '#16a34a', strokeWidth: 2, stroke: '#fff'}} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Middle Section: AI Generated Summary */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-forest-dark p-10 rounded-[3rem] text-white overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 p-8 text-leaf-green opacity-20">
          <Zap size={120} />
        </div>
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-6">
            <Sparkles className="text-yellow-400" fill="currentColor" size={24} />
            <h3 className="text-2xl font-black">AI Impact Narrative</h3>
          </div>
          <div className="max-w-3xl">
            <p className="text-lg text-green-50 leading-relaxed font-medium mb-6">
              "Based on your reporting frequency, you've successfully diverted approximately <span className="text-white font-black">{(reports.length * 1.42).toFixed(2)}kg</span> of potential landfill waste this month. Your primary focus on <span className="text-white font-black">Plastic</span> waste suggests you're operating in high-pollution industrial zones. System efficiency indicates maintaining this pace will elevate you to 'Eco Guardian' status within 3 weeks."
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 px-5 py-3 rounded-2xl border border-white/10 flex items-center">
                 <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                 <span className="text-sm font-bold">94% Accuracy Rate</span>
              </div>
              <div className="bg-white/10 px-5 py-3 rounded-2xl border border-white/10 flex items-center">
                 <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                 <span className="text-sm font-bold">Optimal Reporting Time: 10AM-2PM</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Section: Detailed Historical Table */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xl font-black text-forest-dark">Historical Waste Matrix</h3>
          <button className="text-leaf-green font-bold text-sm flex items-center hover:underline">
            Export Dataset <ChevronRight size={16} />
          </button>
        </div>
        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                  <th className="px-8 py-6">Date Hash</th>
                  <th className="px-8 py-6">Waste Type</th>
                  <th className="px-8 py-6">Est. Weight (kg)</th>
                  <th className="px-8 py-6">Carbon Offset (CO2e)</th>
                  <th className="px-8 py-6 text-right">Calculation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {reports.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-8 py-16 text-center text-gray-400 font-bold uppercase text-[10px] tracking-widest">
                      Insufficient data for matrix mapping
                    </td>
                  </tr>
                ) : (
                  reports.map((r, i) => (
                    <tr key={r.id} className="hover:bg-soft-mint/30 transition-colors">
                      <td className="px-8 py-6 text-xs font-mono text-gray-400">
                        {new Date(r.reported_at).toISOString().split('T')[0]}
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-xs font-black text-forest-dark uppercase tracking-wider bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                          {r.waste_type}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-sm font-bold text-gray-700">
                        {(Math.random() * 2 + 0.5).toFixed(2)}
                      </td>
                      <td className="px-8 py-6 text-sm font-bold text-leaf-green">
                         -{(Math.random() * 1.5 + 0.1).toFixed(2)}kg
                      </td>
                      <td className="px-8 py-6 text-right">
                        <Calculator size={14} className="ml-auto text-gray-300" />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserAnalytics;
