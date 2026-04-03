import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Hospitals from './pages/Hospitals';
import AuthorityPanel from './pages/AuthorityPanel';
import UrbanAdminPanel from './pages/UrbanAdminPanel';
import HospitalAdminPanel from './pages/HospitalAdminPanel';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import Consultation from './pages/Consultation';

const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) => {
  const { isAuthenticated, role } = useAuthStore();
  
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && role && !allowedRoles.includes(role)) return <Navigate to="/dashboard" replace />;
  
  return (
    <>
      <Navbar />
      {children}
      <Chatbot />
    </>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        
        {/* Core User Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/hospitals" element={<ProtectedRoute><Hospitals /></ProtectedRoute>} />
        <Route path="/consultation" element={<ProtectedRoute><Consultation /></ProtectedRoute>} />
        
        {/* Authority Panel */}
        <Route path="/authority" element={<ProtectedRoute allowedRoles={['authority', 'admin']}><AuthorityPanel /></ProtectedRoute>} />
        
        {/* Urban Administration */}
        <Route path="/urban" element={<ProtectedRoute allowedRoles={['urbanAdmin', 'admin']}><UrbanAdminPanel /></ProtectedRoute>} />
        
        {/* Hospital Admin Panel */}
        <Route path="/hospital-admin" element={<ProtectedRoute allowedRoles={['hospitalAdmin', 'admin']}><HospitalAdminPanel /></ProtectedRoute>} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
