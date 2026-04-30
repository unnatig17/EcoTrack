import React, { useState, useEffect } from 'react';
import { 
  BarChart3, Leaf, ShieldCheck, MapPin, TrendingUp, Clock, 
  CheckCircle, Users, Zap, Brain, ChevronRight, AlertCircle,
  ArrowUpRight, BarChart as BarChartIcon, LineChart as LineChartIcon
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar, Cell, LineChart, Line,
  Legend
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const COLORS = ['#16a34a', '#22c55e', '#4ade80', '#86efac'];

const DashboardCard = ({ title, value, icon: Icon, color, delay, trend, link }) => {
  const navigate = useNavigate();
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      onClick={() => link && navigate(link)}
      className={`bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between transition-all duration-300 ${link ? 'cursor-pointer hover:scale-105 hover:shadow-xl hover:border-leaf-green/20' : ''}`}
    >
      <div className="flex items-center space-x-4">
        <div className={`p-4 rounded-2xl ${color} bg-opacity-10 text-${color.split('-')[1]}-700 shadow-sm`}>
          <Icon size={24} />
        </div>
        <div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">{title}</p>
          <p className="text-2xl font-black text-gray-900">{value}</p>
        </div>
      </div>
      {trend && (
        <div className={`text-xs font-bold px-2 py-1 rounded-full ${trend > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
          {trend > 0 ? '+' : ''}{trend}%
        </div>
      )}
    </motion.div>
  );
};

const AdminDashboard = ({ stats, loading }) => {
  const navigate = useNavigate();
  if (loading) return <div className="p-8 text-center font-bold text-forest-dark">Analyzing environmental data...</div>;

  return (
    <div className="space-y-10">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard title="Report Volume" value={stats.summary?.totalReports || 0} icon={BarChart3} color="bg-blue-100" delay={0.1} trend={12} link="/admin/submissions" />
        <DashboardCard title="Active Reporters" value={stats.summary?.totalUsers || 0} icon={Users} color="bg-purple-100" delay={0.2} trend={5} link="/admin/users" />
        <DashboardCard title="Verification Rate" value="94%" icon={ShieldCheck} color="bg-green-100" delay={0.3} link="/admin/analytics" />
        <DashboardCard title="Pending Review" value={stats.summary?.pendingReports || 0} icon={Clock} color="bg-orange-100" delay={0.4} link="/admin/submissions" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Complainants List */}
        <div className="xl:col-span-1 bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-black text-forest-dark">Top Reporters</h3>
            <ChevronRight className="text-gray-300" />
          </div>
          <div className="space-y-4">
            {stats.userStats?.slice(0, 5).map((u, i) => (
              <div key={u.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-leaf-green/20 flex items-center justify-center text-leaf-green font-black">
                    {u.username[0]}
                  </div>
                  <div>
                    <p className="text-sm font-black text-gray-900">{u.username}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{u.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-leaf-green">{u.reportCount} reports</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">{u.ecoPoints} pts</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Predictive Analytics */}
        <div 
          onClick={() => navigate('/admin/predictions')}
          className="xl:col-span-2 bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm cursor-pointer hover:border-leaf-green/20 transition-all group"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-forest-dark group-hover:text-leaf-green transition-colors">AI Waste Projections</h3>
              <p className="text-sm text-gray-400 font-medium text-left">Predictive modeling for next 6 months</p>
            </div>
            <div className="flex items-center space-x-2 text-leaf-green font-bold text-sm bg-leaf-green/5 px-4 py-2 rounded-2xl group-hover:bg-leaf-green group-hover:text-white transition-all">
               <Brain size={18} />
               <span>View Details</span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.predictions}>
                <defs>
                  <linearGradient id="predictionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11, fontWeight: 700}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11, fontWeight: 700}} />
                <Tooltip 
                   contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '15px' }}
                />
                <Area type="monotone" dataKey="predicted" stroke="#16a34a" strokeWidth={4} fillOpacity={1} fill="url(#predictionGradient)" />
                <Line type="monotone" dataKey="actual" stroke="#064e3b" strokeWidth={2} dot={{r: 6, fill: '#064e3b'}} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Efficiency Suggestions */}
      <div 
        onClick={() => navigate('/admin/predictions')}
        className="bg-forest-dark p-10 rounded-[3rem] text-white shadow-2xl shadow-green-200 cursor-pointer hover:scale-[1.01] transition-all group"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3 text-left">
            <Zap className="text-yellow-400" fill="currentColor" />
            <h3 className="text-2xl font-black">AI Efficiency Suggestions</h3>
          </div>
          <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stats.suggestions?.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start space-x-4 bg-white/10 p-6 rounded-3xl backdrop-blur-sm border border-white/10"
            >
              <div className="mt-1 flex-shrink-0">
                <AlertCircle size={20} className="text-leaf-green" />
              </div>
              <p className="text-sm font-medium text-green-50 leading-relaxed italic">
                "{s}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const UserDashboard = ({ reports: userReports }) => {
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <DashboardCard title="My Reports" value={userReports.length} icon={ShieldCheck} color="bg-blue-100" delay={0.1} link="/reports" />
        <DashboardCard title="Eco Points" value={userReports.reduce((acc, r) => acc + 100, 0)} icon={Leaf} color="bg-purple-100" delay={0.2} link="/analytics" />
        <DashboardCard title="Resolved" value={userReports.filter(r => r.status === 'verified').length} icon={CheckCircle} color="bg-green-100" delay={0.3} link="/reports" />
        <DashboardCard title="Carbon Avoided" value={`${(userReports.length * 0.5).toFixed(1)}kg`} icon={TrendingUp} color="bg-orange-100" delay={0.4} link="/analytics" />
      </div>

      <div className="bg-white p-8 lg:p-10 rounded-[3rem] border border-gray-100 shadow-sm">
        <h3 className="text-xl font-black text-forest-dark mb-6">Recent Activity</h3>
        {userReports.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-bold">No reports submitted yet. Let's clean up! 🌿</p>
          </div>
        ) : (
          <div className="space-y-4">
            {userReports.slice(0, 5).map((r) => (
              <div key={r.id} className="flex items-center justify-between p-5 bg-soft-mint/30 rounded-3xl border border-leaf-green/5">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-leaf-green overflow-hidden">
                    <img src={r.image_url} alt="Report" className="w-full h-full object-cover opacity-80" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-gray-900">{r.waste_type}</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{new Date(r.reported_at).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  r.status === 'verified' ? 'bg-green-100 text-green-700' : 
                  r.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                }`}>
                  {r.status}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const [reportsData, setReportsData] = useState([]);
  const [adminStats, setAdminStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (user.role === 'admin') {
          const statsRes = await api.get('/reports/stats');
          setAdminStats(statsRes.data);
        }
        const reportsRes = await api.get('/reports');
        setReportsData(user.role === 'admin' ? reportsRes.data : reportsRes.data.filter(r => r.user_id === user.id));
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  return (
    <div className="p-8 lg:p-12 w-full max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
        <div>
          <p className="text-leaf-green font-bold mb-1">{user.role === 'admin' ? 'Organization Control' : 'Impact Overview'}</p>
          <h1 className="text-4xl font-black text-forest-dark tracking-tight">
            {user.role === 'admin' ? 'Admin Intelligence' : 'My Eco Journey'}
          </h1>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <div className="hidden md:flex bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-black text-gray-400 uppercase tracking-widest">System Online</span>
          </div>
        </div>
      </div>

      {user.role === 'admin' ? (
        <AdminDashboard stats={adminStats} loading={loading} />
      ) : (
        <UserDashboard reports={reportsData} />
      )}
      
      {user.role !== 'admin' && (
        <div className="mt-10 bg-forest-dark p-10 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between shadow-2xl shadow-green-100 overflow-hidden relative">
           <div className="absolute top-0 right-0 w-64 h-64 bg-leaf-green opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
           <div className="mb-6 md:mb-0 max-w-xl z-10">
              <h3 className="text-2xl font-black mb-3">Green Milestone</h3>
              <p className="text-green-100 opacity-80 leading-relaxed font-medium">
                 Join the elite 5% of environmental warriors who are consistently cleaning up the planet. Every report brings us closer to a zero-waste reality.
              </p>
           </div>
           <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 flex flex-col items-center z-10">
               <div className="text-4xl mb-2">🌿</div>
               <p className="text-3xl font-black text-white">{Math.floor(reportsData.length / 5) || 1} Trees</p>
               <p className="text-[10px] text-green-300 font-bold uppercase tracking-widest">Equivalent Impact</p>
           </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
