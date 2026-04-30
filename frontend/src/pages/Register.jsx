import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Leaf, UserPlus, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-soft-mint flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl shadow-leaf-green/10 p-12 border border-leaf-green/5"
      >
        <div className="flex flex-col items-center mb-10 text-center">
          <Link to="/" className="bg-leaf-green p-4 rounded-3xl text-white mb-6 shadow-xl shadow-leaf-green/20">
            <Leaf size={32} />
          </Link>
          <h1 className="text-4xl font-black text-forest-dark tracking-tighter">Join the Mission</h1>
          <p className="text-forest-dark/40 mt-2 font-medium">Create your sustainable identity</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center space-x-3 mb-8 border border-red-100">
            <AlertCircle size={20} />
            <span className="text-sm font-bold">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-black text-forest-dark/40 uppercase tracking-widest mb-3 ml-1">Full Name</label>
            <input 
              type="text" 
              required
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              placeholder="Green Warrior"
              className="w-full bg-soft-mint/50 border border-leaf-green/5 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-leaf-green transition-all font-bold text-forest-dark placeholder:text-forest-dark/20"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-forest-dark/40 uppercase tracking-widest mb-3 ml-1">Email Endpoint</label>
            <input 
              type="email" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="warrior@ecotrack.com"
              className="w-full bg-soft-mint/50 border border-leaf-green/5 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-leaf-green transition-all font-bold text-forest-dark placeholder:text-forest-dark/20"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-forest-dark/40 uppercase tracking-widest mb-3 ml-1">Access Token</label>
            <input 
              type="password" 
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Create a strong password"
              className="w-full bg-soft-mint/50 border border-leaf-green/5 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-leaf-green transition-all font-bold text-forest-dark placeholder:text-forest-dark/20"
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-leaf-green text-white font-black py-5 rounded-2xl hover:brightness-110 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 mt-4 shadow-xl shadow-leaf-green/20 text-lg"
          >
            <span>{loading ? 'Assembling...' : 'Register Profile'}</span>
            {!loading && <UserPlus size={20} />}
          </button>
        </form>

        <p className="text-center mt-10 text-forest-dark/40 font-bold">
          Already a warrior? <Link to="/login" className="text-leaf-green font-black hover:underline underline-offset-4 decoration-2">Sign in here</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
