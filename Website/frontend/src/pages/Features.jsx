import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Zap, Leaf, Target, Globe, Shield } from 'lucide-react';

const Features = () => {
  const features = [
    { icon: <Cpu color="var(--success)" size={32} />, title: "AI Waste Detection", desc: "Advanced CNN model detects waste with high accuracy. Upload images and instantly identify whether they are plastic, paper, metal, or organic.", link: "/app/upload" },
    { icon: <Zap color="#3b82f6" size={32} />, title: "Real-Time Classification", desc: "Get instant results with high confidence score. Our edge-optimized model returns predictions in milliseconds, allowing rapid bulk processing.", link: "/app/dashboard" },
    { icon: <Leaf color="var(--primary)" size={32} />, title: "Eco Recommendations", desc: "Smart suggestions for proper disposal and recycling. Learn how to process the materials safely to minimize environmental impact.", link: "/app/categories" },
    { icon: <Target color="#f59e0b" size={32} />, title: "Recycling Awareness", desc: "Learn and contribute to a cleaner environment. Track your personal environmental impact with detailed charts and statistics.", link: "/app/reports" },
    { icon: <Globe color="#10B981" size={32} />, title: "Smart City Integration", desc: "Designed for smart cities & sustainable future. APIs available for integration with municipal waste management systems.", link: "/app/history" },
    { icon: <Shield color="#8b5cf6" size={32} />, title: "Secure & Reliable", desc: "Your data is safe and privacy protected. We process images securely without retaining personal identifiable information.", link: "/app/settings" }
  ];

  return (
    <div style={{ padding: '60px 0', backgroundColor: '#f9fbf9', minHeight: 'calc(100vh - 160px)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ display: 'inline-block', backgroundColor: 'var(--white)', padding: '8px 16px', borderRadius: '20px', color: 'var(--success)', fontWeight: '600', marginBottom: '16px', border: '1px solid var(--border-color)' }}>
            Why Choose Us
          </div>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--text-dark)', marginBottom: '16px' }}>Smart Features</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            Discover the powerful capabilities of our AI-driven waste management platform designed to make recycling effortless and accurate.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px' }}>
          {features.map((feature, i) => (
            <Link to={feature.link} key={i} className="card" style={{ display: 'flex', flexDirection: 'column', padding: '40px', transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'pointer', backgroundColor: 'white', textDecoration: 'none' }} onMouseOver={e => {e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.08)'}} onMouseOut={e => {e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.03)'}}>
              <div style={{ marginBottom: '24px', backgroundColor: '#f0fdf4', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--text-dark)' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.6, fontSize: '1rem' }}>{feature.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
