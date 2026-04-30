import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, XCircle, CheckCircle, Clock, Search, Filter, 
  ExternalLink, Trash2, Eye, MoreVertical 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import api from '../../services/api';

const AdminSubmissions = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.get('/reports');
        setReports(response.data);
      } catch (err) {
        console.error('Failed to fetch reports:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const handleStatusChange = (id, newStatus) => {
    setReports(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    // In a real app, you'd call the API here
  };

  const filteredReports = reports.filter(r => {
    const matchesFilter = filter === 'all' || r.status === filter;
    const matchesSearch = r.user_email?.toLowerCase().includes(search.toLowerCase()) || 
                         r.waste_type?.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-8 lg:p-12 max-w-[1600px] mx-auto w-full space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between items-start space-y-4 md:space-y-0">
        <div>
          <p className="text-leaf-green font-bold mb-1">Audit Trail</p>
          <h1 className="text-4xl font-black text-forest-dark dark:text-white tracking-tight transition-colors">User Submissions</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {['all', 'pending', 'verified', 'rejected'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                filter === f 
                ? 'bg-leaf-green text-white shadow-lg shadow-leaf-green/20' 
                : 'bg-white dark:bg-gray-800 text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden transition-colors">
        <div className="p-6 border-b border-gray-50 dark:border-white/5 flex items-center justify-between">
           <div className="relative w-full max-w-md">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
             <input 
               type="text" 
               placeholder="Search by email or category..."
               value={search}
               onChange={(e) => setSearch(e.target.value)}
               className="w-full bg-gray-50 dark:bg-gray-900 border-none pl-12 pr-4 py-3 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-leaf-green transition-all"
             />
           </div>
           <div className="flex items-center space-x-2">
             <button className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-gray-400 hover:text-leaf-green transition-colors">
               <Filter size={20} />
             </button>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-gray-900/30 border-b border-gray-50 dark:border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                <th className="px-8 py-6">Date</th>
                <th className="px-8 py-6">Contributor</th>
                <th className="px-8 py-6">Evidence</th>
                <th className="px-8 py-6">Type</th>
                <th className="px-8 py-6 text-center">Status</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-8 py-20 text-center">
                    <div className="w-8 h-8 border-4 border-leaf-green border-t-transparent rounded-full animate-spin mx-auto"></div>
                  </td>
                </tr>
              ) : filteredReports.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-8 py-32 text-center text-gray-400 font-bold">No submissions found matching criteria.</td>
                </tr>
              ) : (
                filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-soft-mint/30 dark:hover:bg-white/5 transition-colors group">
                    <td className="px-8 py-6 text-xs font-mono text-gray-400 whitespace-nowrap">
                      {new Date(report.reported_at).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-forest-dark dark:text-gray-100">{report.username || 'Anonymous'}</span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{report.user_email}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-900 overflow-hidden shadow-sm relative group/img">
                        <img src={report.image_url} alt="Proof" className="w-full h-full object-cover transition-transform group-hover/img:scale-110" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                          <Eye size={16} className="text-white" />
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-3 py-1 bg-leaf-green/10 text-leaf-green rounded-full text-[10px] font-black uppercase tracking-wider">
                        {report.waste_type}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex justify-center">
                        <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          report.status === 'verified' ? 'bg-green-100 text-green-700' : 
                          report.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {report.status === 'verified' ? <CheckCircle size={12} /> : 
                           report.status === 'pending' ? <Clock size={12} /> : <XCircle size={12} />}
                          <span>{report.status}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        {report.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => handleStatusChange(report.id, 'verified')}
                              className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all shadow-sm"
                            >
                              <CheckCircle size={16} />
                            </button>
                            <button 
                              onClick={() => handleStatusChange(report.id, 'rejected')}
                              className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all shadow-sm"
                            >
                              <XCircle size={16} />
                            </button>
                          </>
                        )}
                        <button className="p-2 text-gray-300 hover:text-forest-dark dark:hover:text-white transition-colors">
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminSubmissions;
