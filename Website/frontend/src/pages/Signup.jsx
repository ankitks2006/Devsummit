import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Globe, Eye, EyeOff } from 'lucide-react';

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (name && email && password) {
      navigate('/app/dashboard');
    }
  };

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      backgroundColor: '#f2f7f4',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Elements */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%', width: '40%', height: '40%',
        backgroundColor: '#e6f0ea', borderRadius: '50%', filter: 'blur(60px)'
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', left: '-5%', width: '30%', height: '30%',
        backgroundColor: '#d1e6d8', borderRadius: '50%', filter: 'blur(60px)'
      }} />

      <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', zIndex: 1 }}>
        
        {/* Left Side Info / Graphic */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <Globe color="#1A5319" size={48} />
                <div>
                  <h1 style={{ fontSize: '2rem', color: '#1A5319', margin: 0 }}>Smart Waste</h1>
                  <h1 style={{ fontSize: '2rem', color: '#1A5319', margin: 0 }}>Management</h1>
                </div>
            </div>
            <p style={{ color: '#508D4E', fontSize: '1.2rem' }}>Join the green revolution</p>
        </div>

        {/* Right Side Signup Form */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', color: '#1F2937' }}>Create Account 🌟</h2>
            <p style={{ color: '#6B7280', marginBottom: '32px', fontSize: '0.9rem' }}>Sign up to start classifying waste</p>

            <form onSubmit={handleSignup}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '500' }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '500' }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    className="input-field"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div style={{ marginBottom: '32px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '500' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="input-field"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6B7280' }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Sign Up
                <span style={{ marginLeft: '8px' }}>→</span>
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.875rem', color: '#6B7280' }}>
              Already have an account? <Link to="/login" style={{ color: '#10B981', fontWeight: '500' }}>Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
