import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, AreaChart, Area 
} from 'recharts';
import { TrendingUp, BarChart3, PieChartIcon, Activity, Download } from 'lucide-react';
import { motion } from 'motion/react';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#a855f7'];

const pieData = [
  { name: 'Plastic', value: 400 },
  { name: 'Organic', value: 300 },
  { name: 'Paper', value: 200 },
  { name: 'Glass', value: 150 },
  { name: 'Others', value: 100 },
];

const barData = [
  { month: 'Jan', reports: 65, verifications: 45 },
  { month: 'Feb', reports: 59, verifications: 49 },
  { month: 'Mar', reports: 80, verifications: 72 },
  { month: 'Apr', reports: 81, verifications: 68 },
  { month: 'May', reports: 56, verifications: 42 },
  { month: 'Jun', reports: 55, verifications: 50 },
];

const AdminAnalytics = () => {
  return (
    <div className="p-8 lg:p-12 max-w-[1600px] mx-auto w-full space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between items-start space-y-4 md:space-y-0">
        <div>
          <p className="text-leaf-green font-bold mb-1">Central Intelligence</p>
          <h1 className="text-4xl font-black text-forest-dark dark:text-white tracking-tight">System Analytics</h1>
        </div>
        <button className="flex items-center space-x-2 bg-forest-dark dark:bg-gray-800 text-white px-6 py-4 rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-leaf-green transition-all group">
          <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
          <span>Generate Audit Report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Waste Breakdown Pie Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-sm space-y-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-leaf-green/10 p-2.5 rounded-xl text-leaf-green">
                <PieChartIcon size={20} />
              </div>
              <h3 className="text-lg font-black text-forest-dark dark:text-white">Waste Distribution</h3>
            </div>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={140}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '24px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    padding: '16px' 
                  }} 
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Reports vs Verifications Bar Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-sm space-y-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600">
                <BarChart3 size={20} />
              </div>
              <h3 className="text-lg font-black text-forest-dark dark:text-white">Verification Efficacy</h3>
            </div>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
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
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ 
                    borderRadius: '24px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' 
                  }}
                />
                <Bar dataKey="reports" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={20} />
                <Bar dataKey="verifications" fill="#22c55e" radius={[6, 6, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Global Impact Summary */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
           {[
             { label: 'Total Greenhouse Gases Avoided', value: '18.4 Tons', color: 'bg-green-500', icon: Activity },
             { label: 'Energy Savings (Total kWh)', value: '124,000', color: 'bg-blue-500', icon: TrendingUp },
             { label: 'Active Collection Points', value: '42 Locations', color: 'bg-orange-500', icon: BarChart3 },
           ].map((item, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.2 + idx * 0.1 }}
               className={`${item.color} p-8 rounded-[2.5rem] text-white shadow-xl flex items-center space-x-6 h-40`}
             >
                <div className="bg-white/20 p-4 rounded-2xl">
                  <item.icon size={32} />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">{item.label}</p>
                  <p className="text-3xl font-black">{item.value}</p>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
