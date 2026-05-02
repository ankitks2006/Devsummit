import React, { useState } from 'react';
import { Bell, Menu, Home, LayoutDashboard, UploadCloud, History, LayoutGrid, BarChart2, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const Header = ({ toggleSidebar }) => {
  const { user } = useUser();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  return (
    <div style={{
      height: '72px',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      backgroundColor: 'var(--white)',
      position: 'relative'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', position: 'relative' }}>
        <button 
          onClick={toggleSidebar}
          style={{ color: 'var(--text-light)', cursor: 'pointer' }}
        >
          <Menu size={24} />
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            style={{ color: 'var(--text-light)', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <Bell size={20} />
            <span style={{
              position: 'absolute',
              top: '-2px',
              right: '-2px',
              width: '8px',
              height: '8px',
              backgroundColor: 'var(--danger)',
              borderRadius: '50%'
            }}></span>
          </button>

          {/* Notifications Dropdown */}
          {isNotificationsOpen && (
            <div style={{
              position: 'absolute',
              top: '40px',
              right: '0',
              width: '300px',
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              border: '1px solid #f3f4f6',
              zIndex: 100,
              padding: '16px'
            }}>
              <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '12px', borderBottom: '1px solid #f3f4f6', paddingBottom: '8px', color: 'var(--text-dark)' }}>Notifications</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-dark)', padding: '8px', borderRadius: '8px', transition: 'background 0.2s', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.backgroundColor = '#f9fafb'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <div style={{ fontWeight: '600' }}>System Update</div>
                  <div style={{ color: 'var(--text-light)', fontSize: '0.75rem', marginTop: '4px' }}>The waste classification model has been updated successfully.</div>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-dark)', padding: '8px', borderRadius: '8px', transition: 'background 0.2s', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.backgroundColor = '#f9fafb'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <div style={{ fontWeight: '600' }}>New Category Detected</div>
                  <div style={{ color: 'var(--text-light)', fontSize: '0.75rem', marginTop: '4px' }}>A new waste item "E-waste" was detected in the last scan.</div>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-dark)', padding: '8px', borderRadius: '8px', transition: 'background 0.2s', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.backgroundColor = '#f9fafb'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <div style={{ fontWeight: '600' }}>Weekly Report Ready</div>
                  <div style={{ color: 'var(--text-light)', fontSize: '0.75rem', marginTop: '4px' }}>Your weekly analytics report is available for download.</div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{user.firstName} {user.lastName}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{user.role}</div>
          </div>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            overflow: 'hidden'
          }}>
            {user.avatar ? <img src={user.avatar} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : `${user.firstName?.charAt(0) || ''}${user.lastName?.charAt(0) || ''}`}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
