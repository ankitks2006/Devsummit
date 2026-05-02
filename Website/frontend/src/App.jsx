import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import PublicLayout from './components/PublicLayout';
import Landing from './pages/Landing';
import Features from './pages/Features';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import HistoryPage from './pages/History';
import Categories from './pages/Categories';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import './App.css';

const AppLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <UserProvider>
      <div className="layout">
        <Sidebar isOpen={isSidebarOpen} />
        <div className="main-content" style={{ display: 'flex', flexDirection: 'column', padding: 0 }}>
          <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
          <div style={{ padding: '32px', flex: 1, overflowY: 'auto' }}>
            <Outlet />
          </div>
        </div>
      </div>
    </UserProvider>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes with Shared Header/Footer */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Landing />} />
          <Route path="features" element={<Features />} />
          <Route path="about" element={<About />} />
        </Route>
        
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Private / App Routes */}
        <Route path="/app" element={<AppLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="upload" element={<Home />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="categories" element={<Categories />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
