import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Leaf, LogIn, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await login(email, password);
      console.log('Token and user received from backend:', response);
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Login error detail:', err);
      const message = err.response?.data?.message || err.response?.data?.error || 'Check your network or backend connection.';
      setError(`Login failed: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (e, demoEmail, demoPass) => {
    e.preventDefault();
    setEmail(demoEmail);
    setPassword(demoPass);
    setError('');
    setLoading(true);
    try {
      const response = await login(demoEmail, demoPass);
      console.log('Quick login successful:', response);
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Quick login error detail:', err);
      setError('Connection refused. Ensure the backend server is running on port 3000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-soft-mint flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl shadow-leaf-green/10 overflow-hidden border border-leaf-green/5"
      >
        <div className="p-12">
          <div className="flex flex-col items-center mb-10 text-center">
            <Link to="/" className="bg-leaf-green p-4 rounded-3xl text-white mb-6 shadow-xl shadow-leaf-green/20">
              <Leaf size={32} />
            </Link>
            <h1 className="text-4xl font-black text-forest-dark tracking-tighter">Impact Ready</h1>
            <p className="text-forest-dark/40 mt-2 font-medium">Continue your sustainability journey</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center space-x-3 mb-8 border border-red-100">
              <AlertCircle size={20} />
              <span className="text-sm font-bold">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-black text-forest-dark/40 uppercase tracking-widest mb-3 ml-1">Email Identifier</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="warrior@ecotrack.com"
                className="w-full bg-soft-mint/50 border border-leaf-green/5 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-leaf-green transition-all font-bold text-forest-dark placeholder:text-forest-dark/20"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-forest-dark/40 uppercase tracking-widest mb-3 ml-1">Access Token</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-soft-mint/50 border border-leaf-green/5 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-leaf-green transition-all font-bold text-forest-dark placeholder:text-forest-dark/20"
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-leaf-green text-white font-black py-5 rounded-2xl hover:brightness-110 transition-all shadow-xl shadow-leaf-green/20 flex items-center justify-center space-x-2 disabled:opacity-50 text-lg"
            >
              <span>{loading ? 'Validating...' : 'Log In Component'}</span>
              {!loading && <LogIn size={20} />}
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-leaf-green/5">
             <p className="text-xs font-black text-forest-dark/30 uppercase tracking-widest mb-6 text-center">One-Click Seed Access</p>
             <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={(e) => quickLogin(e, 'admin@eco.com', '123456')}
                  className="bg-leaf-green/5 border border-leaf-green/10 p-4 rounded-2xl hover:bg-leaf-green/10 transition-colors group"
                >
                  <p className="text-xs font-black text-leaf-green">Admin Account</p>
                  <p className="text-[10px] text-forest-dark/40 font-bold mt-1 group-hover:text-leaf-green">Eco-Supervisor</p>
                </button>
                <button 
                  onClick={(e) => quickLogin(e, 'user@eco.com', '123456')}
                  className="bg-leaf-green/5 border border-leaf-green/10 p-4 rounded-2xl hover:bg-leaf-green/10 transition-colors group"
                >
                  <p className="text-xs font-black text-leaf-green">User Account</p>
                  <p className="text-[10px] text-forest-dark/40 font-bold mt-1 group-hover:text-leaf-green">Eco-Warrior</p>
                </button>
             </div>
          </div>

          <p className="text-center mt-12 text-forest-dark/40 font-bold">
            New warrior? <Link to="/register" className="text-leaf-green font-black hover:underline underline-offset-4 decoration-2">Assemble here</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
