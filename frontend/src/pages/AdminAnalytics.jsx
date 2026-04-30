import React from 'react';
import { BarChart3 } from 'lucide-react';

const AdminAnalytics = () => (
  <div className="p-12 flex flex-col items-center justify-center min-h-[60vh]">
    <div className="p-6 bg-blue-100 rounded-full text-blue-600 mb-6">
      <BarChart3 size={48} />
    </div>
    <h1 className="text-4xl font-black text-forest-dark mb-4">Original Analytics</h1>
    <p className="text-gray-500 font-medium">Detailed breakdown of historical waste data and carbon metrics.</p>
  </div>
);

export default AdminAnalytics;
