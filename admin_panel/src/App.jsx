import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import DashboardLayout from './components/DashboardLayout';
import AdminDashboard from './pages/AdminDashboard';
import WorkerDashboard from './pages/WorkerDashboard';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import Level1Dashboard from './pages/Level1Dashboard';
import Level2Dashboard from './pages/Level2Dashboard';
import SuperAdminRegister from './pages/SuperAdminRegister';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import LiveCamera from './pages/LiveCamera';

function App() {
  const [adminLevel, setAdminLevel] = useState(null);
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  useEffect(() => {
    if (role === 'ADMIN') {
      const user = JSON.parse(localStorage.getItem('user'));
      if (user) {
        setAdminLevel(user.level);
      }
    }
  }, [role]);

  const renderAdminDashboard = () => {
    if (adminLevel === 0) return <SuperAdminDashboard />;
    if (adminLevel === 1) return <Level1Dashboard />;
    if (adminLevel === 2) return <Level2Dashboard />;
    return <AdminDashboard />;
  };

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/super-admin-setup" element={<SuperAdminRegister />} />
      
      <Route path="/" element={token ? <DashboardLayout /> : <Navigate to="/login" />}>
        {role === 'ADMIN' && (
          <>
            <Route index element={<Navigate to="/admin" />} />
            <Route path="admin" element={renderAdminDashboard()} />
            <Route path="live" element={<LiveCamera />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </>
        )}
        {role === 'WORKER' && (
          <>
            <Route index element={<Navigate to="/worker" />} />
            <Route path="worker" element={<WorkerDashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </>
        )}
        {(!role) && <Route index element={<Navigate to="/login" />} />}
      </Route>
      
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
