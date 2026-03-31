import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import TopAppBar from './components/layout/TopAppBar';
import BottomNavBar from './components/layout/BottomNavBar';
import SidebarDrawer from './components/layout/SidebarDrawer';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import Yuvaks from './pages/Yuvaks';
import Events from './pages/Events';
import MarkAttendance from './pages/MarkAttendance';
import Login from './pages/Login';
import Signup from './pages/Signup';

const AppLayout = ({ children, onMenuClick }) => {
  return (
    <>
      <TopAppBar onMenuClick={onMenuClick} />
      <div className="pt-16 pb-24 md:pb-0">
        {children}
      </div>
      <BottomNavBar />
    </>
  );
};

const ProtectedRoute = ({ children, onMenuClick }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return <AppLayout onMenuClick={onMenuClick}>{children}</AppLayout>;
};

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const token = localStorage.getItem('token');

  // Sync token to check if user needs to be redirected from auth pages
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  if (token && isAuthPage) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      {token && !isAuthPage && (
        <SidebarDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
      )}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/" element={<ProtectedRoute onMenuClick={() => setDrawerOpen(true)}><Dashboard /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute onMenuClick={() => setDrawerOpen(true)}><Reports /></ProtectedRoute>} />
        <Route path="/yuvaks" element={<ProtectedRoute onMenuClick={() => setDrawerOpen(true)}><Yuvaks /></ProtectedRoute>} />
        <Route path="/events" element={<ProtectedRoute onMenuClick={() => setDrawerOpen(true)}><Events /></ProtectedRoute>} />
        <Route path="/attendance" element={<ProtectedRoute onMenuClick={() => setDrawerOpen(true)}><MarkAttendance /></ProtectedRoute>} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
