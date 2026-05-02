import React, { useState } from 'react';
import { User, Lock, Bell, Globe } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Settings = () => {
  const { user, setUser } = useUser();
  const [formData, setFormData] = useState({ ...user });
  const [activeTab, setActiveTab] = useState('profile');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, avatar: URL.createObjectURL(file) });
    }
  };

  const handleSave = () => {
    setUser(formData);
    alert('Settings saved successfully!');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getTabStyle = (tabName) => {
    const isActive = activeTab === tabName;
    return {
      display: 'flex', 
      alignItems: 'center', 
      gap: '12px', 
      padding: '12px 16px', 
      borderRadius: '8px', 
      backgroundColor: isActive ? '#e6f0ea' : 'transparent', 
      color: isActive ? 'var(--primary)' : 'var(--text-light)', 
      fontWeight: isActive ? '600' : 'normal', 
      border: 'none', 
      cursor: 'pointer', 
      textAlign: 'left', 
      fontSize: '0.95rem'
    };
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '40px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '8px', color: 'var(--text-dark)' }}>Settings</h1>
        <p style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>Manage your account settings and preferences.</p>
      </div>

      <div style={{ display: 'flex', gap: '32px' }}>
        
        {/* Left Sidebar for Settings Navigation */}
        <div style={{ width: '240px', flexShrink: 0 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button style={getTabStyle('profile')} onClick={() => setActiveTab('profile')}>
              <User size={18} /> Profile
            </button>
            <button style={getTabStyle('password')} onClick={() => setActiveTab('password')}>
              <Lock size={18} /> Password
            </button>
            <button style={getTabStyle('notifications')} onClick={() => setActiveTab('notifications')}>
              <Bell size={18} /> Notifications
            </button>
            <button style={getTabStyle('system')} onClick={() => setActiveTab('system')}>
              <Globe size={18} /> System
            </button>
          </div>
        </div>

        {/* Right Content Area */}
        <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '16px', padding: '32px', border: '1px solid #f3f4f6', minHeight: '400px' }}>
          
          {activeTab === 'profile' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>Profile Information</h2>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#f3f4f6', overflow: 'hidden' }}>
                  {formData.avatar ? <img src={formData.avatar} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <User size={40} color="#9ca3af" style={{ margin: '20px' }}/>}
                </div>
                <div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <label style={{ backgroundColor: 'var(--primary)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: '500', fontSize: '0.85rem', cursor: 'pointer', display: 'inline-block' }}>
                      Change Avatar
                      <input type="file" accept="image/png, image/jpeg, image/gif" onChange={handleImageUpload} style={{ display: 'none' }} />
                    </label>
                    <button type="button" onClick={() => setFormData({...formData, avatar: null})} style={{ backgroundColor: 'transparent', color: '#ef4444', border: '1px solid #fee2e2', padding: '8px 16px', borderRadius: '8px', fontWeight: '500', fontSize: '0.85rem', cursor: 'pointer' }}>Remove</button>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '8px' }}>JPG, GIF or PNG. Max size of 800K</p>
                </div>
              </div>

              <form>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '8px' }}>First Name</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontSize: '0.95rem' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '8px' }}>Last Name</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontSize: '0.95rem' }} />
                  </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '8px' }}>Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontSize: '0.95rem' }} />
                </div>

                <div style={{ marginBottom: '32px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '8px' }}>Role</label>
                  <input type="text" name="role" value={formData.role} onChange={handleChange} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontSize: '0.95rem' }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" onClick={handleSave} style={{ backgroundColor: 'var(--primary)', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: '500', fontSize: '0.95rem', cursor: 'pointer' }}>
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'password' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>Change Password</h2>
              <form>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '8px' }}>Current Password</label>
                  <input type="password" placeholder="Enter current password" style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontSize: '0.95rem' }} />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '8px' }}>New Password</label>
                  <input type="password" placeholder="Enter new password" style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontSize: '0.95rem' }} />
                </div>
                <div style={{ marginBottom: '32px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '8px' }}>Confirm New Password</label>
                  <input type="password" placeholder="Confirm new password" style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontSize: '0.95rem' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => alert('Password updated successfully!')} style={{ backgroundColor: 'var(--primary)', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: '500', fontSize: '0.95rem', cursor: 'pointer' }}>
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>Notification Preferences</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input type="checkbox" defaultChecked id="notif1" style={{ width: '18px', height: '18px', accentColor: 'var(--primary)', cursor: 'pointer' }} />
                  <label htmlFor="notif1" style={{ fontSize: '0.95rem', color: 'var(--text-dark)', cursor: 'pointer' }}>Email me when new uploads are classified</label>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input type="checkbox" defaultChecked id="notif2" style={{ width: '18px', height: '18px', accentColor: 'var(--primary)', cursor: 'pointer' }} />
                  <label htmlFor="notif2" style={{ fontSize: '0.95rem', color: 'var(--text-dark)', cursor: 'pointer' }}>Send weekly analytical reports</label>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input type="checkbox" id="notif3" style={{ width: '18px', height: '18px', accentColor: 'var(--primary)', cursor: 'pointer' }} />
                  <label htmlFor="notif3" style={{ fontSize: '0.95rem', color: 'var(--text-dark)', cursor: 'pointer' }}>Push notifications for low confidence items</label>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
                  <button type="button" onClick={handleSave} style={{ backgroundColor: 'var(--primary)', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: '500', fontSize: '0.95rem', cursor: 'pointer' }}>
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>System Preferences</h2>
              <form>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '8px' }}>Interface Theme</label>
                  <select style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontSize: '0.95rem', backgroundColor: 'white', cursor: 'pointer' }}>
                    <option>System Default</option>
                    <option>Light Theme</option>
                    <option>Dark Theme</option>
                  </select>
                </div>
                <div style={{ marginBottom: '32px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-dark)', marginBottom: '8px' }}>Language</label>
                  <select style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none', fontSize: '0.95rem', backgroundColor: 'white', cursor: 'pointer' }}>
                    <option>English (US)</option>
                    <option>Hindi (IN)</option>
                    <option>Spanish (ES)</option>
                    <option>French (FR)</option>
                  </select>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" onClick={handleSave} style={{ backgroundColor: 'var(--primary)', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: '500', fontSize: '0.95rem', cursor: 'pointer' }}>
                    Save System Settings
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
