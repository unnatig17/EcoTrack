import React from 'react';
import { ShieldAlert } from 'lucide-react';

const AdminReports = () => (
  <div className="p-12 flex flex-col items-center justify-center min-h-[60vh]">
    <div className="p-6 bg-leaf-green/10 rounded-full text-leaf-green mb-6">
      <ShieldAlert size={48} />
    </div>
    <h1 className="text-4xl font-black text-forest-dark mb-4">Detailed Reports</h1>
    <p className="text-gray-500 font-medium">This section will contain the filtered table of all user submissions.</p>
  </div>
);

export default AdminReports;
