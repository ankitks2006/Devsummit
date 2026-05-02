import React from 'react';
import { Target, Shield, Heart } from 'lucide-react';

const About = () => {
  const team = [
    { name: "Aarav Gupta", role: "Machine Learning Lead", img: "https://i.pravatar.cc/150?u=a042581f4e29026024d" },
    { name: "Diya Sharma", role: "Frontend Developer", img: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
    { name: "Rohan Verma", role: "Backend Developer", img: "https://i.pravatar.cc/150?u=a04258a2462d826712d" },
    { name: "Sneha Patil", role: "UI/UX Designer", img: "https://i.pravatar.cc/150?u=a04258114e29026302d" },
  ];

  return (
    <div style={{ backgroundColor: 'var(--white)', minHeight: 'calc(100vh - 160px)', padding: '60px 0' }}>
      <div className="container">
        
        {/* About Section */}
        <div style={{ textAlign: 'center', marginBottom: '60px', maxWidth: '800px', margin: '0 auto 60px' }}>
          <div style={{ display: 'inline-block', backgroundColor: '#e6f0ea', padding: '8px 16px', borderRadius: '20px', color: 'var(--primary)', fontWeight: '600', marginBottom: '16px' }}>
            Our Mission
          </div>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--text-dark)', marginBottom: '24px' }}>About the Project</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', lineHeight: 1.8 }}>
            Smart Waste Management is an AI-powered web application that classifies waste into different categories and promotes proper waste disposal and recycling. Our mission is to build a cleaner, greener, and more sustainable future through intelligent technology.
          </p>
        </div>

        {/* Core Values */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px', marginBottom: '80px' }}>
          <div style={{ textAlign: 'center', padding: '32px', backgroundColor: '#f9fbf9', borderRadius: '16px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#e6f0ea', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <Target size={32} color="var(--primary)" />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--text-dark)' }}>AI for Good</h3>
            <p style={{ color: 'var(--text-light)', lineHeight: 1.6 }}>We harness the power of artificial intelligence to solve real-world environmental challenges.</p>
          </div>
          
          <div style={{ textAlign: 'center', padding: '32px', backgroundColor: '#f9fbf9', borderRadius: '16px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <Heart size={32} color="#6366f1" />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--text-dark)' }}>Sustainability</h3>
            <p style={{ color: 'var(--text-light)', lineHeight: 1.6 }}>Everything we build is designed to minimize waste and maximize the recycling potential of our communities.</p>
          </div>

          <div style={{ textAlign: 'center', padding: '32px', backgroundColor: '#f9fbf9', borderRadius: '16px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <Shield size={32} color="#f59e0b" />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--text-dark)' }}>Smart City</h3>
            <p style={{ color: 'var(--text-light)', lineHeight: 1.6 }}>We provide the foundational infrastructure for municipalities to automate and optimize waste pipelines.</p>
          </div>
        </div>

        {/* Team Section */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-dark)', marginBottom: '16px' }}>Our Team</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '48px', maxWidth: '600px', margin: '0 auto 48px' }}>
            Meet the talented developers and designers who built the Smart Waste Management platform for the hackathon.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
            {team.map((member, i) => (
              <div key={i} className="card" style={{ padding: '32px 16px', textAlign: 'center' }}>
                <img src={member.img} alt={member.name} style={{ width: '120px', height: '120px', borderRadius: '50%', marginBottom: '20px', objectFit: 'cover', border: '4px solid #f3f4f6' }} />
                <h4 style={{ fontSize: '1.25rem', marginBottom: '8px', color: 'var(--text-dark)' }}>{member.name}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: '600' }}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
