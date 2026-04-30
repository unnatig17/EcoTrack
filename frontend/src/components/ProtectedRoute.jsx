import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Robust check: if state says no user, check localStorage briefly
  const token = localStorage.getItem('eco_token');
  const savedUser = localStorage.getItem('eco_user');
  const hasLocalAuth = token && savedUser && savedUser !== 'undefined';

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-soft-mint">
        <div className="w-12 h-12 border-4 border-leaf-green border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-forest-dark/40 font-bold">Resuming Journey...</p>
      </div>
    );
  }

  // If context says no user AND localStorage is empty, then redirect
  if (!user && !hasLocalAuth) {
    console.log('No user detected in state or storage, redirecting to login');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
