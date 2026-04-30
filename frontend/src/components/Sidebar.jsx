import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { 
  Leaf, BarChart3, Camera, MessageSquare, User, Settings, 
  LogOut, Menu, X, ShieldCheck, TrendingUp, Users, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const [isExpanded, setIsExpanded] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const userNavItems = [
    { label: 'Dashboard', path: '/dashboard', icon: BarChart3 },
    { label: 'Submit Report', path: '/report', icon: Camera },
    { label: 'Detailed Reports', path: '/reports', icon: ShieldCheck },
    { label: 'Analytics', path: '/analytics', icon: TrendingUp },
    { label: 'AI Eco-Bot', path: '/chat', icon: MessageSquare },
    { label: 'My Profile', path: '/profile', icon: Users },
  ];

  const adminNavItems = [
    { label: 'Control Center', path: '/dashboard', icon: BarChart3 },
    { label: 'User Submissions', path: '/admin/submissions', icon: Camera },
    { label: 'System Analytics', path: '/admin/analytics', icon: TrendingUp },
    { label: 'AI Predictions', path: '/admin/predictions', icon: MessageSquare },
    { label: 'User Directory', path: '/admin/users', icon: Users },
  ];

  const navItems = user?.role === 'admin' ? adminNavItems : userNavItems;

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isExpanded ? 280 : 88 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="h-screen bg-white dark:bg-gray-800 border-r border-leaf-green/10 dark:border-white/5 flex flex-col z-50 sticky top-0 transition-colors duration-300"
    >
      {/* Header */}
      <div className="h-24 flex items-center justify-between px-6 mb-4">
        <AnimatePresence mode="wait">
          {isExpanded && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center space-x-3"
            >
              <div className="bg-leaf-green p-2.5 rounded-2xl text-white shadow-lg shadow-leaf-green/20">
                <Leaf size={22} />
              </div>
              <span className="text-xl font-black text-forest-dark dark:text-white tracking-tighter transition-colors">EcoTrack</span>
            </motion.div>
          )}
          {!isExpanded && (
             <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="mx-auto bg-leaf-green p-2.5 rounded-2xl text-white shadow-lg shadow-leaf-green/20"
            >
              <Leaf size={22} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="absolute -right-3 top-28 bg-white dark:bg-gray-800 border border-leaf-green/10 dark:border-white/10 p-1 rounded-full shadow-md text-leaf-green hover:bg-leaf-green hover:text-white transition-all z-[60]"
      >
        {isExpanded ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>

      {/* Nav Items */}
      <div className="flex-1 px-4 space-y-2 overflow-y-auto">
        <div className="mb-4">
           {isExpanded && (
             <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Navigation</p>
           )}
           <nav className="space-y-1.5">
             {navItems.map((item) => (
                <NavLink 
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `
                    flex items-center group relative h-12 rounded-2xl transition-all duration-300
                    ${isActive 
                      ? 'bg-leaf-green text-white shadow-lg shadow-leaf-green/20' 
                      : 'text-forest-dark/70 dark:text-gray-400 hover:bg-leaf-green/5 dark:hover:bg-leaf-green/10 hover:text-leaf-green'}
                    ${isExpanded ? 'px-4 space-x-4' : 'justify-center'}
                  `}
                >
                  <item.icon size={22} className={`${isExpanded ? '' : 'flex-shrink-0'}`} />
                  {isExpanded && (
                    <span className="text-sm font-bold truncate">{item.label}</span>
                  )}
                  {!isExpanded && (
                    <div className="absolute left-full ml-4 px-3 py-1 bg-forest-dark text-white text-[11px] font-bold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[100]">
                      {item.label}
                    </div>
                  )}
                </NavLink>
             ))}
           </nav>
        </div>

        <div>
           {isExpanded && (
             <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Configuration</p>
           )}
           <nav className="space-y-1.5">
              <NavLink 
                to="/settings"
                className={({ isActive }) => `
                  flex items-center group relative h-12 rounded-2xl transition-all duration-300
                  ${isActive 
                    ? 'bg-leaf-green text-white shadow-lg shadow-leaf-green/20' 
                    : 'text-forest-dark/70 dark:text-gray-400 hover:bg-leaf-green/5 dark:hover:bg-leaf-green/10 hover:text-leaf-green'}
                  ${isExpanded ? 'px-4 space-x-4' : 'justify-center'}
                `}
              >
                <Settings size={22} />
                {isExpanded && <span className="text-sm font-bold">Settings</span>}
                {!isExpanded && (
                    <div className="absolute left-full ml-4 px-3 py-1 bg-forest-dark text-white text-[11px] font-bold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[100]">
                      Settings
                    </div>
                )}
              </NavLink>
           </nav>
        </div>
      </div>

      {/* Footer Profile */}
      <div className="p-4 border-t border-leaf-green/5 dark:border-white/5">
        <div className={`flex items-center ${isExpanded ? 'bg-soft-mint/50 dark:bg-gray-900/50 p-3 rounded-2xl transition-colors' : 'justify-center'}`}>
          <div className="w-10 h-10 rounded-xl bg-leaf-green flex-shrink-0 flex items-center justify-center text-white font-black">
            {user?.username?.[0]?.toUpperCase()}
          </div>
          {isExpanded && (
            <div className="ml-3 min-w-0">
               <p className="text-sm font-black text-forest-dark dark:text-white truncate uppercase tracking-tight">{user?.username}</p>
               <p className="text-[10px] text-leaf-green font-bold uppercase tracking-wider">{user?.role}</p>
            </div>
          )}
        </div>
        
        <button 
          onClick={handleLogout}
          className={`w-full flex items-center mt-4 rounded-xl text-red-500 hover:bg-red-50 transition-all font-bold group relative
            ${isExpanded ? 'px-4 py-3 space-x-4' : 'justify-center h-12'}
          `}
        >
          <LogOut size={20} />
          {isExpanded && <span className="text-sm">Sign Out</span>}
          {!isExpanded && (
            <div className="absolute left-full ml-4 px-3 py-1 bg-red-500 text-white text-[11px] font-bold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[100]">
              Sign Out
            </div>
          )}
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
