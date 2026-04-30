import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Leaf, BarChart3, Camera, MessageSquare, User, Settings, LogOut, Menu, X, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const userNavItems = [
    { label: 'Dashboard', path: '/dashboard', icon: BarChart3 },
    { label: 'Submit Report', path: '/report', icon: Camera },
    { label: 'Detailed Reports', path: '/reports', icon: ShieldCheck },
    { label: 'Analytics', path: '/analytics', icon: TrendingUp },
    { label: 'AI Eco-Bot', path: '/chat', icon: MessageSquare },
    { label: 'My Profile', path: '/profile', icon: Users },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  const adminNavItems = [
    { label: 'Reports', path: '/admin/reports', icon: Camera },
    { label: 'Original Analytics', path: '/admin/analytics', icon: BarChart3 },
    { label: 'AI Predictions', path: '/admin/predictions', icon: MessageSquare },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  const navItems = user?.role === 'admin' ? adminNavItems : userNavItems;

  const LinkItem = ({ item, mobile }) => (
    <NavLink 
      to={item.path}
      onClick={() => setIsOpen(false)}
      className={({ isActive }) => `
        flex items-center space-x-2 px-4 py-2 rounded-xl transition-all font-bold
        ${isActive 
          ? 'bg-leaf-green text-white shadow-lg shadow-leaf-green/20' 
          : 'text-forest-dark/70 hover:bg-leaf-green/10 hover:text-leaf-green'}
        ${mobile ? 'text-lg p-5 w-full' : 'text-sm'}
      `}
    >
      <item.icon size={mobile ? 24 : 18} />
      <span>{item.label}</span>
    </NavLink>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-leaf-green/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <NavLink to="/" className="flex items-center space-x-2">
          <div className="bg-leaf-green p-2 rounded-xl text-white">
            <Leaf size={24} />
          </div>
          <span className="text-xl font-black text-forest-dark tracking-tighter">EcoTrack</span>
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => (
            <LinkItem key={item.path} item={item} />
          ))}
          <button 
            onClick={handleLogout}
            className="ml-4 flex items-center space-x-2 px-4 py-2 rounded-xl text-red-500 hover:bg-red-50 font-bold transition-colors text-sm"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 bg-leaf-green/5 rounded-xl text-leaf-green"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-20 left-0 w-full bg-white border-b border-leaf-green/10 p-6 flex flex-col space-y-2 shadow-2xl"
          >
            {navItems.map((item) => (
              <LinkItem key={item.path} item={item} mobile />
            ))}
            <button 
              onClick={handleLogout}
              className="w-full flex items-center space-x-4 p-5 rounded-2xl text-red-500 bg-red-50 font-black mt-4"
            >
              <LogOut size={24} />
              <span>Log Out</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
