import React, { useState, useEffect } from 'react';
import { 
  Users, Search, Filter, Mail, Shield, 
  Leaf, Calendar, MoreHorizontal, UserPlus, FileText 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import api from '../../services/api';

const UserRow = ({ user }) => (
  <tr className="hover:bg-soft-mint/30 dark:hover:bg-white/5 transition-colors group border-b border-gray-50 dark:border-white/5">
    <td className="px-8 py-6">
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 rounded-xl bg-leaf-green flex-shrink-0 flex items-center justify-center text-white font-black">
          {user.username?.[0]?.toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-black text-forest-dark dark:text-white uppercase tracking-tight">{user.username}</p>
          <div className="flex items-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">
            <Mail size={10} className="mr-1" />
            {user.email}
          </div>
        </div>
      </div>
    </td>
    <td className="px-8 py-6">
      <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
        user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
      }`}>
        <Shield size={12} />
        <span>{user.role}</span>
      </div>
    </td>
    <td className="px-8 py-6">
      <div className="flex items-center space-x-2 text-forest-dark dark:text-gray-100 italic">
        <Leaf size={16} className="text-leaf-green" />
        <span className="text-sm font-black">{(user.points || 0).toLocaleString()}</span>
      </div>
    </td>
    <td className="px-8 py-6">
       <div className="flex items-center text-xs font-mono text-gray-400">
         <Calendar size={14} className="mr-2" />
         {new Date(user.joined_at || Date.now()).toLocaleDateString()}
       </div>
    </td>
    <td className="px-8 py-6 text-right">
       <button className="p-2 text-gray-300 hover:text-forest-dark dark:hover:text-white transition-colors">
         <MoreHorizontal size={20} />
       </button>
    </td>
  </tr>
);

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Mocking user fetch since we might not have a public user list endpint yet
        // In reality, you'd have an admin endpoint /admin/users
        const mockUsers = [
          { id: 1, username: 'EcoAdmin', email: 'admin@ecotrack.com', role: 'admin', points: 15400, joined_at: '2023-11-01' },
          { id: 2, username: 'JohnDoe', email: 'john@example.com', role: 'user', points: 2300, joined_at: '2024-01-15' },
          { id: 3, username: 'GreenWarrior', email: 'warrior@earth.net', role: 'user', points: 5600, joined_at: '2024-02-20' },
          { id: 4, username: 'SustainAlly', email: 'ally@green.org', role: 'user', points: 1200, joined_at: '2024-03-05' },
          { id: 5, username: 'NatureLover', email: 'nature@forest.com', role: 'user', points: 8900, joined_at: '2023-12-10' },
        ];
        setUsers(mockUsers);
      } catch (err) {
        console.error('Failed to fetch users:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 lg:p-12 max-w-[1600px] mx-auto w-full space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between items-start space-y-4 md:space-y-0">
        <div>
          <p className="text-leaf-green font-bold mb-1">Human Resources</p>
          <h1 className="text-4xl font-black text-forest-dark dark:text-white tracking-tight">User Directory</h1>
        </div>
        <button className="flex items-center space-x-2 bg-leaf-green text-white px-6 py-4 rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl shadow-leaf-green/20 hover:scale-105 active:scale-95 transition-all">
          <UserPlus size={18} />
          <span>Invite Member</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden transition-colors">
            <div className="p-6 border-b border-gray-50 dark:border-white/5 flex items-center justify-between">
               <div className="relative w-full max-w-md">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                 <input 
                   type="text" 
                   placeholder="Search members..."
                   value={search}
                   onChange={(e) => setSearch(e.target.value)}
                   className="w-full bg-gray-50 dark:bg-gray-900 border-none pl-12 pr-4 py-3 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-leaf-green transition-all"
                 />
               </div>
               <button className="flex items-center space-x-2 text-gray-400 hover:text-leaf-green font-bold text-xs uppercase tracking-widest transition-colors">
                  <FileText size={16} />
                  <span>Export CSV</span>
               </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 dark:bg-gray-900/30 border-b border-gray-50 dark:border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                    <th className="px-8 py-6">Member Profile</th>
                    <th className="px-8 py-6">Role</th>
                    <th className="px-8 py-6">Impact Score</th>
                    <th className="px-8 py-6">Member Since</th>
                    <th className="px-8 py-6 text-right">Settings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-white/5">
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="px-8 py-20 text-center">
                        <div className="w-8 h-8 border-4 border-leaf-green border-t-transparent rounded-full animate-spin mx-auto"></div>
                      </td>
                    </tr>
                  ) : filteredUsers.map(user => (
                    <UserRow key={user.id} user={user} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-white dark:bg-gray-800 p-8 rounded-[3rem] border border-leaf-green/10 dark:border-white/5 shadow-sm">
             <h3 className="text-lg font-black text-forest-dark dark:text-white italic mb-6">Audience Growth</h3>
             <div className="space-y-6">
                {[
                  { label: 'Active This Week', value: '1,240', change: '+12%' },
                  { label: 'New Registrations', value: '86', change: '+5%' },
                  { label: 'Platform Retention', value: '94.2%', change: '+0.4%' }
                ].map((stat, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-gray-50 dark:border-white/5 pb-4 last:border-0 last:pb-0">
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{stat.label}</p>
                      <p className="text-xl font-black text-forest-dark dark:text-white">{stat.value}</p>
                    </div>
                    <span className="text-[10px] font-black text-green-500 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-lg">
                      {stat.change}
                    </span>
                  </div>
                ))}
             </div>
           </div>

           <div className="bg-forest-dark dark:bg-gray-900 p-8 rounded-[3rem] text-white">
              <h3 className="text-lg font-black italic mb-4">Admin Advisory</h3>
              <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                Platform engagement is higher than last month. Consider rewarding top contributors with "Green Ambassador" roles to boost verification speed.
              </p>
              <button className="w-full py-4 bg-white text-forest-dark rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg">
                 Review Top Contributors
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
