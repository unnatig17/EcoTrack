import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

// Pages
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ReportSubmission from './pages/ReportSubmission.jsx';
import AIChatbot from './pages/AIChatbot.jsx';
import Profile from './pages/Profile.jsx';
import Settings from './pages/Settings.jsx';
import AdminSubmissions from './pages/admin/AdminSubmissions.jsx';
import AdminAnalytics from './pages/admin/AdminAnalytics.jsx';
import AdminPredictions from './pages/admin/AdminPredictions.jsx';
import AdminUsers from './pages/admin/AdminUsers.jsx';
import UserReports from './pages/UserReports.jsx';
import UserAnalytics from './pages/UserAnalytics.jsx';

const AppContent = () => {
  const { user, loading } = useAuth();
  const location = useLocation();
  
  // Robust check for sidebar and fallback
  const token = localStorage.getItem('eco_token');
  const hasAuth = !!user || (!!token && token !== 'undefined');
  
  // Hide sidebar on auth pages and home page (unless logged in)
  const isAuthPage = ['/login', '/register'].includes(location.pathname);
  const isHomePage = location.pathname === '/';
  const showSidebar = hasAuth && !isAuthPage && !isHomePage && !loading;

  return (
    <div className={`min-h-screen w-full bg-soft-mint/30 dark:bg-gray-900 text-forest-dark dark:text-gray-100 transition-colors duration-300 flex ${showSidebar ? 'overflow-hidden h-screen' : 'flex-col'}`}>
      {showSidebar && <Sidebar />}
      
      <main className={`flex-1 ${showSidebar ? 'overflow-y-auto' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/report" element={
            <ProtectedRoute>
              <ReportSubmission />
            </ProtectedRoute>
          } />
          <Route path="/reports" element={
            <ProtectedRoute>
              <UserReports />
            </ProtectedRoute>
          } />
          <Route path="/analytics" element={
            <ProtectedRoute>
              <UserAnalytics />
            </ProtectedRoute>
          } />
          <Route path="/chat" element={
            <ProtectedRoute>
              <AIChatbot />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          } />
          <Route path="/admin/submissions" element={
            <ProtectedRoute>
              <AdminSubmissions />
            </ProtectedRoute>
          } />
          <Route path="/admin/analytics" element={
            <ProtectedRoute>
              <AdminAnalytics />
            </ProtectedRoute>
          } />
          <Route path="/admin/predictions" element={
            <ProtectedRoute>
              <AdminPredictions />
            </ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute>
              <AdminUsers />
            </ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={hasAuth ? <Dashboard /> : <Home />} />
        </Routes>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}
