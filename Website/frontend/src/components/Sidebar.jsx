import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, LayoutDashboard, UploadCloud, History, LayoutGrid, BarChart2, Settings, LogOut, Globe } from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="sidebar" style={{ backgroundColor: '#072011' }}>
      <div className="sidebar-logo" style={{ padding: '32px 24px' }}>
        <Globe color="#10B981" size={32} />
        <div>
          <div style={{ fontSize: '1.25rem', color: 'white', lineHeight: 1.2 }}>Smart Waste</div>
          <div style={{ fontSize: '0.875rem', fontWeight: 'normal', color: '#a3c2a8' }}>Management</div>
        </div>
      </div>
      
      <div className="nav-links">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Home size={20} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/app/dashboard" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/app/upload" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <UploadCloud size={20} />
          <span>Upload</span>
        </NavLink>
        <NavLink to="/app/history" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <History size={20} />
          <span>History</span>
        </NavLink>
        <NavLink to="/app/categories" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <LayoutGrid size={20} />
          <span>Categories</span>
        </NavLink>
        <NavLink to="/app/reports" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <BarChart2 size={20} />
          <span>Reports</span>
        </NavLink>
        <NavLink to="/app/settings" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
        
        <div style={{ marginTop: 'auto' }}>
          <NavLink to="/login" className="nav-item">
            <LogOut size={20} />
            <span>Logout</span>
          </NavLink>
        </div>
      </div>
      
      <div style={{ padding: '24px', backgroundColor: '#0a2e18', margin: '24px 16px', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Globe color="white" size={20} />
          </div>
          <strong style={{ fontSize: '1rem', color: 'white' }}>Go Green Today!</strong>
        </div>
        <p style={{ fontSize: '0.85rem', color: '#a3c2a8', lineHeight: 1.5, marginTop: '12px' }}>
          Every small action counts towards a cleaner tomorrow.
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
