import React, { useState, useContext } from 'react';
import { Settings as SettingsIcon, Bell, Shield, Eye, Database, Info, Moon, Sun, MessageCircle, Send, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext.jsx';

const SettingsRow = ({ icon: Icon, title, desc, action }) => (
  <div className="flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors rounded-2xl">
    <div className="flex items-center space-x-4 text-left">
      <div className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm text-gray-600 dark:text-gray-400">
        <Icon size={20} />
      </div>
      <div>
        <p className="font-bold text-gray-900 dark:text-gray-100">{title}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
      </div>
    </div>
    {action}
  </div>
);

const Settings = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleFeedback = (e) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const confirmSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFeedback('');
    setShowConfirm(false);
  };

  return (
    <div className="p-8 lg:p-12 max-w-4xl mx-auto">
      <div className="mb-12 flex items-center justify-between">
        <h1 className="text-4xl font-black text-green-900 dark:text-leaf-green tracking-tight transition-colors">Settings</h1>
        <button 
          onClick={toggleTheme}
          className={`p-4 rounded-2xl transition-all shadow-lg ${isDarkMode ? 'bg-leaf-green text-white shadow-leaf-green/20' : 'bg-white text-green-700 shadow-green-100 border border-gray-100'}`}
        >
          {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </div>

      <div className="space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-[3rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden transition-colors"
        >
          <div className="p-8 border-b border-gray-50 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
             <h2 className="text-lg font-black text-green-900 dark:text-leaf-green flex items-center">
                <Bell size={20} className="mr-2" />
                Notifications
             </h2>
          </div>
          <div className="p-4">
            <SettingsRow 
              icon={Bell} 
              title="Report Alerts" 
              desc="Get notified when your reports are verified." 
              action={<div className="w-12 h-6 bg-green-600 rounded-full relative shadow-inner"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>} 
            />
            <SettingsRow 
              icon={Info} 
              title="Eco Tips" 
              desc="Daily sustainability recommendation popups." 
              action={<div className="w-12 h-6 bg-gray-200 dark:bg-gray-700 rounded-full relative"><div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>} 
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-[3rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden transition-colors"
        >
          <div className="p-8 border-b border-gray-50 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
             <h2 className="text-lg font-black text-green-900 dark:text-leaf-green flex items-center">
                <MessageCircle size={20} className="mr-2" />
                Suggestions & Feedback
             </h2>
          </div>
          <form onSubmit={handleFeedback} className="p-8">
             <p className="text-sm text-gray-400 mb-6 font-medium">Help us improve EcoTrack with your ideas for new features or recycling tips.</p>
             <div className="relative">
                <textarea 
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="w-full p-6 rounded-3xl outline-none focus:ring-2 focus:ring-green-500 h-32 transition-all font-medium bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-gray-100"
                />
                <button 
                  type="submit"
                  disabled={!feedback.trim()}
                  className="absolute bottom-4 right-4 bg-green-600 text-white p-3 rounded-2xl hover:bg-green-700 transition-all shadow-lg shadow-green-100 disabled:opacity-30"
                >
                  {submitted ? <Info size={20} /> : <Send size={20} />}
                </button>
             </div>
             {submitted && (
               <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-green-500 font-bold text-sm">
                 Thank you! Your feedback has been received.
               </motion.p>
             )}
          </form>
        </motion.div>
      </div>

      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-8 rounded-[2.5rem] shadow-2xl max-w-sm w-full text-center relative"
            >
              <button 
                onClick={() => setShowConfirm(false)}
                className="absolute top-6 right-6 p-2 rounded-xl transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400"
              >
                <X size={20} />
              </button>

              <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6 text-green-600 dark:text-leaf-green">
                <MessageCircle size={32} />
              </div>
              
              <h3 className="text-xl font-black mb-2 text-forest-dark dark:text-gray-100">Submit Feedback?</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-8 leading-relaxed font-medium">Once submitted, your thoughts will be shared with our green engineering team to improve EcoTrack.</p>
              
              <div className="flex space-x-3">
                <button 
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 py-4 px-6 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300 rounded-2xl font-bold hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmSubmit}
                  className="flex-1 py-4 px-6 bg-green-600 text-white rounded-2xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-100"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Settings;
