import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { User, Mail, Shield, Award, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="p-8 lg:p-12 max-w-5xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-green-900 tracking-tight">User Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1 bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col items-center text-center"
        >
          <div className="w-32 h-32 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-4xl font-black border-4 border-white shadow-xl mb-6">
            {user?.username?.charAt(0) || 'U'}
          </div>
          <h2 className="text-2xl font-black text-green-900 mb-1">{user?.username}</h2>
          <p className="text-green-600 font-bold mb-6 capitalize">{user?.role} Activist</p>
          
          <div className="w-full space-y-4 pt-6 border-t border-gray-50">
             <div className="flex items-center space-x-3 text-gray-500">
                <Mail size={18} />
                <span className="text-sm truncate">{user?.email}</span>
             </div>
             <div className="flex items-center space-x-3 text-gray-500">
                <Calendar size={18} />
                <span className="text-sm">Joined April 2024</span>
             </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-green-900 mb-8 flex items-center">
              <Award size={24} className="mr-3 text-green-600" />
              Achievements
            </h3>
            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: 'Cloud Saver', icon: '☁️', desc: 'Recycled 10kg' },
                 { label: 'Spotter', icon: '🔍', desc: '5 Reports' },
                 { label: 'Eco Scholar', icon: '📚', desc: 'Chatted with AI' },
                 { label: 'Verified', icon: '✅', desc: 'Clean profile' }
               ].map((badge, i) => (
                 <div key={i} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-center space-x-4">
                    <span className="text-3xl">{badge.icon}</span>
                    <div>
                      <p className="font-bold text-green-900">{badge.label}</p>
                      <p className="text-xs text-gray-500">{badge.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="bg-green-900 p-10 rounded-[3rem] text-white overflow-hidden relative">
            <Shield size={120} className="absolute -right-10 -bottom-10 text-white opacity-10" />
            <h3 className="text-xl font-bold mb-4">Security Status</h3>
            <p className="text-green-100 opacity-80 mb-6">Your account is fully protected with JWT authentication and binary password hashing.</p>
            <div className="flex space-x-3">
               <div className="h-2 w-12 bg-green-400 rounded-full"></div>
               <div className="h-2 w-12 bg-green-400 rounded-full"></div>
               <div className="h-2 w-12 bg-green-400 rounded-full"></div>
               <div className="h-2 w-12 bg-green-400 rounded-full"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
