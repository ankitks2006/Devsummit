import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Globe, Eye, EyeOff, ShieldCheck, UploadCloud, LayoutGrid, Zap, BarChart2 } from 'lucide-react';
import heroBin from '../assets/hero_bin.png';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate('/app/dashboard');
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f9f6', overflow: 'hidden', fontFamily: 'Inter, sans-serif' }}>
      
      {/* Left Column: Graphic & Features */}
      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', padding: '40px', position: 'relative' }}>
        
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', zIndex: 10 }}>
          <Globe color="var(--primary)" size={40} />
          <div>
            <h1 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', margin: 0, fontWeight: '800' }}>Smart Waste</h1>
            <h1 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', margin: 0, fontWeight: '800' }}>Management</h1>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginTop: '4px' }}>AI Powered Waste Classification</div>
          </div>
        </div>

        {/* Hero Image */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', marginTop: '-40px' }}>
          {/* Abstract green background blobs behind image */}
          <div style={{ position: 'absolute', width: '400px', height: '400px', backgroundColor: '#e2efe6', borderRadius: '50%', filter: 'blur(80px)', zIndex: 0 }}></div>
          <img src={heroBin} alt="Recycling Bin" style={{ width: '80%', maxWidth: '400px', zIndex: 1, objectFit: 'contain' }} />
        </div>

        {/* Bottom Features & Footer */}
        <div style={{ zIndex: 10 }}>
          <div style={{ display: 'flex', gap: '16px', color: 'var(--text-light)', fontSize: '0.8rem', justifyContent: 'center', marginBottom: '24px' }}>
            <span>Secure</span>
            <span>•</span>
            <span>Smart</span>
            <span>•</span>
            <span>Sustainable</span>
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.75rem', color: '#9ca3af', marginBottom: '32px' }}>
            © 2024 Smart Waste Management. All rights reserved.
          </div>

          {/* Features Box (Bottom Left) */}
          <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', maxWidth: '300px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', marginBottom: '20px', color: 'var(--text-dark)' }}>
              <ShieldCheck size={20} color="var(--success)" /> Features
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.875rem', color: 'var(--text-light)' }}>
                <Globe size={16} color="var(--success)" /> AI Powered Classification
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.875rem', color: 'var(--text-light)' }}>
                <UploadCloud size={16} color="var(--success)" /> Batch Image Upload
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.875rem', color: 'var(--text-light)' }}>
                <LayoutGrid size={16} color="var(--success)" /> Multiple Waste Categories
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.875rem', color: 'var(--text-light)' }}>
                <Zap size={16} color="var(--success)" /> Real-time Results
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.875rem', color: 'var(--text-light)' }}>
                <BarChart2 size={16} color="var(--success)" /> Analytics Dashboard
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Right Column: Floating Login Card */}
      <div style={{ flex: '1', display: 'flex', justifyContent: 'flex-start', alignItems: 'center', paddingLeft: '40px' }}>
        <div style={{ 
          backgroundColor: 'white', 
          width: '100%', 
          maxWidth: '420px', 
          padding: '40px', 
          borderRadius: '24px', 
          boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
          position: 'relative',
          zIndex: 20
        }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '8px', color: 'var(--text-dark)' }}>Welcome Back! 👋</h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '32px', fontSize: '0.95rem' }}>Login to continue to your account</p>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-dark)' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  style={{ width: '100%', padding: '14px 16px', border: '1px solid #e5e7eb', borderRadius: '12px', outline: 'none', fontSize: '0.95rem' }}
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-dark)' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? "text" : "password"}
                  style={{ width: '100%', padding: '14px 16px', border: '1px solid #e5e7eb', borderRadius: '12px', outline: 'none', fontSize: '0.95rem' }}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', fontSize: '0.875rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--text-light)' }}>
                <input type="checkbox" style={{ accentColor: 'var(--primary)', width: '16px', height: '16px' }} />
                <span>Remember me</span>
              </label>
              <a href="#" style={{ color: 'var(--success)', fontWeight: '600', textDecoration: 'none' }}>Forgot Password?</a>
            </div>

            <button type="submit" style={{ 
              width: '100%', 
              backgroundColor: 'var(--primary)', 
              color: 'white', 
              padding: '16px', 
              borderRadius: '12px', 
              fontWeight: '600', 
              fontSize: '1rem',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '8px',
              transition: 'background-color 0.2s'
            }}>
              Login
              <span>→</span>
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '32px', fontSize: '0.9rem', color: 'var(--text-light)' }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--success)', fontWeight: '600', textDecoration: 'none' }}>Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
