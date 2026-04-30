import React, { useState, useEffect } from 'react';
import { ShieldCheck, Calendar, Tag, Info, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const UserReports = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.get('/reports');
        // Filter reports for the logged in user
        const userReports = response.data.filter(r => r.user_id === user.id);
        setReports(userReports);
      } catch (err) {
        console.error('Failed to fetch reports:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, [user]);

  const StatusBadge = ({ status }) => {
    const configs = {
      verified: { icon: CheckCircle, className: 'bg-green-100 text-green-700' },
      pending: { icon: Clock, className: 'bg-orange-100 text-orange-700' },
      rejected: { icon: AlertCircle, className: 'bg-red-100 text-red-700' }
    };
    const config = configs[status] || configs.pending;
    const Icon = config.icon;
    
    return (
      <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${config.className}`}>
        <Icon size={12} />
        <span>{status}</span>
      </div>
    );
  };

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto w-full">
      <div className="mb-12">
        <p className="text-leaf-green font-bold mb-1">Citizen Oversight</p>
        <h1 className="text-4xl font-black text-forest-dark tracking-tight">Detailed Reports</h1>
      </div>

      <div className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                <th className="px-8 py-6">Submission Date</th>
                <th className="px-8 py-6">Visual Proof</th>
                <th className="px-8 py-6">Category</th>
                <th className="px-8 py-6">Context</th>
                <th className="px-8 py-6">Status</th>
                <th className="px-8 py-6 text-right">Eco Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 border-4 border-leaf-green border-t-transparent rounded-full animate-spin mb-4"></div>
                      <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Retrieving logs...</p>
                    </div>
                  </td>
                </tr>
              ) : reports.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-8 py-32 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-6 border-2 border-dashed border-gray-200">
                        <ShieldCheck size={32} />
                      </div>
                      <p className="text-forest-dark font-black text-lg mb-2">No reports submitted yet.</p>
                      <p className="text-gray-400 font-medium max-w-xs mx-auto">Your contributions will appear here once you start reporting waste in your area.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                reports.map((report, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={report.id} 
                    className="hover:bg-soft-mint/30 transition-colors"
                  >
                    <td className="px-8 py-6 text-sm font-bold text-gray-500">
                      {new Date(report.reported_at).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-8 py-6">
                      <div className="w-14 h-14 rounded-2xl bg-gray-100 overflow-hidden border border-gray-100 shadow-sm">
                        <img 
                          src={report.image_url} 
                          alt="Evidence" 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-2">
                        <Tag size={14} className="text-leaf-green" />
                        <span className="text-sm font-black text-forest-dark">{report.waste_type}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="max-w-xs">
                        <p className="text-xs font-medium text-gray-600 truncate">{report.description || 'No description provided'}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <StatusBadge status={report.status} />
                    </td>
                    <td className="px-8 py-6 text-right">
                      <span className="text-sm font-black text-leaf-green">+100</span>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserReports;
