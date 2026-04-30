import React, { useState, useRef } from 'react';
import { Camera, MapPin, Leaf, CheckCircle, ArrowRight, Loader2, ShieldCheck, Upload, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import api from '../services/api.js';

const Report = () => {
  const [formData, setFormData] = useState({
    waste_type: '',
    description: '',
    latitude: 0,
    longitude: 0,
    image_url: ''
  });
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const handleGeo = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setFormData({
          ...formData,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude
        });
      });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a local URL for preview
      const localUrl = URL.createObjectURL(file);
      setFormData({ ...formData, image_url: localUrl, waste_type: '' });
      
      // Mock AI detection
      setAnalyzing(true);
      setTimeout(() => {
        const categories = ['Plastic', 'Metal', 'Organic', 'E-Waste'];
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        setFormData(prev => ({ ...prev, waste_type: randomCategory }));
        setAnalyzing(false);
      }, 2000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.waste_type || !formData.image_url) {
      alert('Please upload an image and ensure classification is complete.');
      return;
    }
    setLoading(true);
    try {
      // We send the data. In a real app we'd upload the file to a CDN first.
      // For this demo, we'll use the existing fallback/preview logic.
      await api.post('/reports', {
        ...formData,
        image_url: 'https://images.unsplash.com/photo-1595273670150-db0a2d368c6a?auto=format&fit=crop&q=80&w=600' // Real-world link for the demo
      });
      setSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[80vh]">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[3.5rem] border border-green-50 shadow-2xl flex flex-col items-center text-center max-w-md"
        >
          <div className="bg-green-100 p-6 rounded-full text-green-600 mb-8">
            <CheckCircle size={64} />
          </div>
          <h2 className="text-3xl font-black text-green-900 mb-4 tracking-tight">Report Received!</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Thank you for being an Eco Warrior. Our AI has classified your report and your Eco-Points are now updating.
          </p>
          <button 
            onClick={() => setSuccess(false)}
            className="bg-green-600 text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-green-100 hover:bg-green-700 transition-all flex items-center"
          >
            Report More <ArrowRight size={20} className="ml-2" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-8 lg:p-12 max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-green-900 tracking-tight">Waste Report</h1>
        <p className="text-gray-500 mt-2">Upload a photo to let our AI identify and log the environmental hazard.</p>
      </div>

      <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*"
          />
          
          <div 
            onClick={() => fileInputRef.current.click()}
            className="aspect-square bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 group hover:border-green-300 hover:bg-green-50 cursor-pointer transition-all overflow-hidden relative"
          >
            {formData.image_url ? (
              <>
                <img src={formData.image_url} alt="Waste" className={`absolute inset-0 w-full h-full object-cover ${analyzing ? 'opacity-50 grayscale' : ''}`} />
                {analyzing && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/10 backdrop-blur-[2px]">
                    <div className="w-16 h-16 border-4 border-white border-t-green-500 rounded-full animate-spin mb-4"></div>
                    <p className="text-white font-black uppercase tracking-widest text-sm drop-shadow-md">AI Identifying...</p>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="bg-gray-100 p-6 rounded-full mb-4 group-hover:bg-green-100 group-hover:text-green-600 transition-colors">
                  <Upload size={40} />
                </div>
                <p className="font-bold text-gray-500">Click to Upload Photo</p>
                <p className="text-xs text-gray-400 mt-2">Max Size: 10MB (JPG, PNG)</p>
              </>
            )}
          </div>
          
          <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
             <div className="flex items-center space-x-3 mb-2">
                <MapPin size={20} className="text-green-600" />
                <span className="font-bold text-green-900">GPS Location</span>
             </div>
             <p className="text-sm text-gray-600 mb-4 font-mono">
               {formData.latitude !== 0 ? `${formData.latitude.toFixed(4)}, ${formData.longitude.toFixed(4)}` : 'Location not pinned'}
             </p>
             <button 
              onClick={handleGeo}
              className="w-full py-3 bg-white border border-green-200 text-green-800 rounded-xl font-bold text-sm hover:bg-green-100 transition-colors"
             >
                Pin Point Precise Location
             </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">Detected Category</label>
              {formData.waste_type && (
                <div className="flex items-center space-x-1 text-[10px] font-black text-leaf-green bg-green-50 px-2 py-0.5 rounded-full">
                  <Sparkles size={10} />
                  <span>AI DETECTED</span>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Plastic', 'Metal', 'Organic', 'E-Waste', 'Glass', 'Paper'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({...formData, waste_type: type})}
                  className={`p-3.5 rounded-2xl font-black text-xs transition-all border ${
                    formData.waste_type === type 
                    ? 'bg-green-600 text-white border-green-600 shadow-lg shadow-green-100' 
                    : 'bg-gray-50 text-gray-400 border-gray-100 hover:bg-gray-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            {!formData.waste_type && !analyzing && formData.image_url && (
              <div className="mt-3 flex items-center space-x-2 text-amber-600 bg-amber-50 p-3 rounded-xl border border-amber-100">
                <AlertCircle size={14} />
                <p className="text-[10px] font-bold">Please select a category if AI detection failed.</p>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Additional Details</label>
            <textarea 
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="e.g. Broken glass on the sidewalk, near the bus stop..."
              className="w-full bg-gray-50 border border-gray-100 p-5 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 h-32 font-medium"
            />
          </div>

          <div className="flex items-center space-x-4 p-5 bg-orange-50 rounded-2xl border border-orange-100">
             <Leaf size={24} className="text-orange-600" />
             <p className="text-sm text-orange-900 leading-snug">
               <span className="font-black">Early Bird Bonus:</span> Reports submitted now earn <span className="font-black">+20 Eco-Points</span>!
             </p>
          </div>

          <button 
            type="submit" 
            disabled={loading || analyzing || !formData.image_url}
            className="w-full bg-green-600 text-white font-black py-5 rounded-3xl hover:bg-green-700 transition-all shadow-xl shadow-green-100 flex items-center justify-center space-x-3 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <ShieldCheck size={24} />}
            <span>{loading ? 'Submitting...' : 'Submit Final Report'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Report;
