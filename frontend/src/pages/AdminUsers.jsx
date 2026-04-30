import React from 'react';
import { Users } from 'lucide-react';

const AdminUsers = () => (
  <div className="p-12 flex flex-col items-center justify-center min-h-[60vh]">
    <div className="p-6 bg-orange-100 rounded-full text-orange-600 mb-6">
      <Users size={48} />
    </div>
    <h1 className="text-4xl font-black text-forest-dark mb-4">Reporter Management</h1>
    <p className="text-gray-500 font-medium">Manage user accounts and view contribution leaderboards.</p>
  </div>
);

export default AdminUsers;
