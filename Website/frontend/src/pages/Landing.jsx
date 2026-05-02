import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, UploadCloud, Cpu } from 'lucide-react';

const Landing = () => {
  return (
    <div style={{ backgroundColor: 'var(--white)' }}>
      {/* Hero Section */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', minHeight: 'calc(100vh - 80px)', padding: '40px 0' }}>
        <div style={{ flex: 1, paddingRight: '100px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#e6f0ea', color: 'var(--primary)', padding: '8px 16px', borderRadius: '20px', marginBottom: '24px', fontWeight: '500' }}>
            <Cpu size={18} /> Powered by AI
          </div>
          <h1 style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: 1.2, color: 'var(--text-dark)', marginBottom: '24px' }}>
            Smart Waste <br />
            Management <br />
            <span style={{ color: 'var(--primary)' }}>using AI</span>
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '40px', maxWidth: '500px', lineHeight: 1.6 }}>
            Upload waste images and let AI classify recyclable materials instantly. Build a cleaner tomorrow with smart classification.
          </p>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '48px' }}>
            <Link to="/app/dashboard" className="btn-primary" style={{ padding: '14px 32px', fontSize: '1.1rem', textDecoration: 'none' }}>
              &nbsp; &nbsp;Try Demo
            </Link>
          </div>

          <div style={{ display: 'flex', gap: '48px' }}>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>1.2K+</div>
              <div style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Images Classified</div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)' }}>98.6%</div>
              <div style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Accuracy</div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>7</div>
              <div style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Waste Categories</div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, position: 'relative' }}>
          {/* Abstract hero image placeholder representation */}
          <div style={{
            width: '100%',
            paddingBottom: '100%',
            backgroundColor: '#e6f0ea',
            borderRadius: '50%',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
              <Globe color="var(--primary)" size={150} opacity={0.8} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
