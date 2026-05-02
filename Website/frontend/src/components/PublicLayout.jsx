import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Globe } from 'lucide-react';

const PublicLayout = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <div style={{ backgroundColor: 'var(--white)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Shared Public Header */}
      <div style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', borderBottom: '1px solid #f3f4f6' }}>

        {/* Left Corner: Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', textDecoration: 'none' }}>
          <Globe size={28} />
          <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>SmartWaste</span>
        </Link>

        {/* Middle: Navigation */}
        <nav className="public-nav" style={{ display: 'flex', gap: '32px' }}>
          <Link to="/" style={{ color: path === '/' ? 'var(--primary)' : 'var(--text-dark)', fontWeight: path === '/' ? '600' : '500', textDecoration: 'none' }}>Home</Link>
          <Link to="/features" style={{ color: path === '/features' ? 'var(--primary)' : 'var(--text-dark)', fontWeight: path === '/features' ? '600' : '500', textDecoration: 'none' }}>Features</Link>
          <Link to="/about" style={{ color: path === '/about' ? 'var(--primary)' : 'var(--text-dark)', fontWeight: path === '/about' ? '600' : '500', textDecoration: 'none' }}>About Us</Link>
          <Link to="/app/dashboard" style={{ color: 'var(--text-dark)', fontWeight: '500', textDecoration: 'none' }}>Dashboard</Link>
        </nav>

        {/* Right Corner: Get Started Button */}
        <Link to="/login" className="btn-primary" style={{ padding: '10px 24px', borderRadius: '24px', textDecoration: 'none' }}>
          Get Started
        </Link>

      </div>

      {/* Page Content */}
      <div style={{ flex: 1 }}>
        <Outlet />
      </div>

      {/* Shared Public Footer */}
      <div style={{ backgroundColor: '#f9fbf9', padding: '40px 0', borderTop: '1px solid #e5e7eb', marginTop: 'auto' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-light)' }}>
            <Globe size={20} />
            <span style={{ fontWeight: '500' }}>SmartWaste Management © 2024</span>
          </div>
          <div style={{ display: 'flex', gap: '24px' }}>
            <Link to="/features" style={{ color: 'var(--text-light)', textDecoration: 'none', fontSize: '0.9rem' }}>Features</Link>
            <Link to="/about" style={{ color: 'var(--text-light)', textDecoration: 'none', fontSize: '0.9rem' }}>About Us</Link>
            <Link to="/login" style={{ color: 'var(--text-light)', textDecoration: 'none', fontSize: '0.9rem' }}>Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicLayout;
