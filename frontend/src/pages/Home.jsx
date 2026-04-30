import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';
import { motion } from 'motion/react';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
    className="bg-white p-8 rounded-3xl border border-green-50 shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="bg-green-100 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-green-700">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold mb-3 text-green-900">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </motion.div>
);

const Home = () => {
  return (
    <div className="bg-soft-mint min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center space-x-2 bg-leaf-green/10 text-leaf-green w-fit px-4 py-1.5 rounded-full mb-8 font-bold text-xs uppercase tracking-widest">
              <Zap size={14} />
              <span>Smart Waste Revolution</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-black text-forest-dark leading-[1.05] mb-8 tracking-tighter">
              Turn Your <span className="text-leaf-green">Impact</span> Into Data.
            </h1>
            <p className="text-xl text-forest-dark/70 mb-10 leading-relaxed max-w-lg font-medium">
              Join thousands of Eco-Warriors using AI to classify waste, track carbon offsets, and build a sustainable future one snap at a time.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/register" className="bg-leaf-green text-white px-10 py-5 rounded-2xl font-black hover:bg-leaf-green/90 transition-all flex items-center justify-center shadow-2xl shadow-leaf-green/30 text-lg">
                Start Impacting <ArrowRight size={22} className="ml-3" />
              </Link>
              <Link to="/login" className="bg-white text-forest-dark border-2 border-leaf-green/10 px-10 py-5 rounded-2xl font-black hover:bg-leaf-green/5 transition-all flex items-center justify-center text-lg">
                Sign In
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-leaf-green aspect-square rounded-[5rem] rotate-3 relative z-0 overflow-hidden shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200" 
                alt="Green forest" 
                className="absolute inset-0 w-full h-full object-cover -rotate-3 transition-transform hover:rotate-0 duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/40 to-transparent"></div>
            </div>
            
            {/* Floaties */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2.5rem] shadow-2xl border border-leaf-green/5 z-10 hidden md:flex items-center space-x-5"
            >
              <div className="bg-leaf-green/10 p-4 rounded-2xl text-leaf-green">
                <Globe size={32} />
              </div>
              <div>
                <p className="text-3xl font-black text-forest-dark tracking-tight">1.2M+</p>
                <p className="text-sm font-bold text-forest-dark/40 uppercase tracking-widest">Items Classified</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-8 bg-white rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-5xl font-black text-forest-dark mb-6 tracking-tight">Ecosystem Architecture</h2>
              <p className="text-xl text-forest-dark/60 font-medium leading-relaxed">We provide the technical foundation for personal sustainability through three core pillars of impact.</p>
            </div>
            <Link to="/register" className="text-leaf-green font-black flex items-center hover:translate-x-2 transition-transform">
              Explore Our Tech <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard 
              icon={Zap} 
              title="Neural Classification" 
              description="Snap a photo of any waste. Our proprietary models identify material, recyclability, and local disposal pathways instantly." 
              delay={0.1}
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="Immutable Proof" 
              description="Verified reports contribute to your Eco-Score, creating a transparent record of your personal environmental contribution." 
              delay={0.2}
            />
            <FeatureCard 
              icon={Leaf} 
              title="Eco-Bot Insights" 
              description="Connect with our AI assistant for real-time sustainability coaching, recycling tips, and environmental data." 
              delay={0.3}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
