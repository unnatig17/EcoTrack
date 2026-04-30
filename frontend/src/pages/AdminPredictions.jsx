import React from 'react';
import { Brain } from 'lucide-react';

const AdminPredictions = () => (
  <div className="p-12 flex flex-col items-center justify-center min-h-[60vh]">
    <div className="p-6 bg-purple-100 rounded-full text-purple-600 mb-6">
      <Brain size={48} />
    </div>
    <h1 className="text-4xl font-black text-forest-dark mb-4">AI Predictions</h1>
    <p className="text-gray-500 font-medium">Future waste trends and resource allocation forecasts.</p>
  </div>
);

export default AdminPredictions;
