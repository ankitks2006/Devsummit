import React, { useState, useRef } from 'react';
import { UploadCloud, X, ArrowRight, CheckCircle2, Recycle, Image as ImageIcon } from 'lucide-react';

const Home = () => {
  const [images, setImages] = useState([]);
  const [isClassifying, setIsClassifying] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file, idx) => ({
      id: Date.now() + idx,
      url: URL.createObjectURL(file),
      name: file.name
    }));
    setImages(prev => [...prev, ...newImages]);
    // Reset input value so the same file can be selected again
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Mock initial images to match design perfectly
  const mockImages = [
    { id: 1, url: 'https://images.unsplash.com/photo-1528323273322-d81458248d40?w=500&q=80', name: 'plastic1.jpg' },
    { id: 2, url: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=500&q=80', name: 'glass1.jpg' },
    { id: 3, url: 'https://images.unsplash.com/photo-1582408921715-18e7806365c1?w=500&q=80', name: 'organic1.jpg' },
    { id: 4, url: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=500&q=80', name: 'metal1.jpg' },
    { id: 5, url: 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?w=500&q=80', name: 'plastic2.jpg' },
    { id: 6, url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=500&q=80', name: 'paper1.jpg' },
    { id: 7, url: 'https://images.unsplash.com/photo-1605600659873-d808a1d85715?w=500&q=80', name: 'plastic3.jpg' },
    { id: 8, url: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=500&q=80', name: 'metal2.jpg' },
    { id: 9, url: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=500&q=80', name: 'glass2.jpg' },
    { id: 10, url: 'https://images.unsplash.com/photo-1582408921715-18e7806365c1?w=500&q=80', name: 'organic2.jpg' },
    { id: 11, url: 'https://images.unsplash.com/photo-1528323273322-d81458248d40?w=500&q=80', name: 'plastic4.jpg' },
    { id: 12, url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=500&q=80', name: 'paper2.jpg' },
  ];

  React.useEffect(() => {
    setImages(mockImages);
  }, []);

  const handleClassify = () => {
    setIsClassifying(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsClassifying(false), 500);
          return 100;
        }
        return p + 10;
      });
    }, 200);
  };

  return (
    <div style={{ padding: '0 24px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '8px', color: 'var(--text-dark)' }}>Upload Waste Collection</h1>
        <p style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>Upload multiple images of waste for AI classification</p>
      </div>

      <div style={{ 
        border: '2px dashed #10B981', 
        backgroundColor: '#fbfdfc',
        borderRadius: '16px',
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '60px 24px',
        marginBottom: '32px',
        textAlign: 'center'
      }}>
        <UploadCloud size={56} color="#10B981" style={{ marginBottom: '16px' }} />
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px', color: 'var(--text-dark)' }}>Drag & drop images here</h3>
        <p style={{ color: 'var(--text-light)', marginBottom: '16px', fontSize: '0.9rem' }}>or</p>
        <button 
          onClick={() => fileInputRef.current?.click()}
          style={{ 
          backgroundColor: '#1A5319', 
          color: 'white', 
          padding: '12px 32px', 
          borderRadius: '8px', 
          fontWeight: '600',
          border: 'none',
          cursor: 'pointer',
          marginBottom: '16px',
          fontSize: '1rem'
        }}>Choose Files</button>
        <input 
          type="file" 
          multiple 
          accept="image/*" 
          ref={fileInputRef} 
          onChange={handleFileUpload} 
          style={{ display: 'none' }} 
        />
        <p style={{ fontSize: '0.85rem', color: '#9ca3af', lineHeight: 1.5 }}>
          You can upload up to 50 images at once<br/>(JPG, PNG, JPEG - Max 10MB each)
        </p>
      </div>

      {images.length > 0 && (
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-dark)' }}>Selected Images ({images.length})</h3>
            <button onClick={() => setImages([])} style={{ color: '#ef4444', fontSize: '0.875rem', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer' }}>Clear All</button>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', 
            gap: '12px',
            marginBottom: '32px'
          }}>
            {images.map((img) => (
              <div key={img.id} style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', aspectRatio: '1', border: '1px solid #e5e7eb' }}>
                <img src={img.url} alt={img.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button 
                  onClick={() => setImages(images.filter(i => i.id !== img.id))}
                  style={{ 
                  position: 'absolute', top: '6px', right: '6px', 
                  backgroundColor: 'white', borderRadius: '50%', width: '20px', height: '20px', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)', border: 'none', cursor: 'pointer'
                }}>
                  <X size={12} color="#4b5563" />
                </button>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button 
              onClick={handleClassify} 
              disabled={isClassifying} 
              style={{ 
                backgroundColor: '#1A5319', 
                color: 'white', 
                padding: '16px 48px', 
                borderRadius: '8px', 
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '1rem'
              }}
            >
              {isClassifying ? `Classifying... ${progress}%` : 'Start Classification'}
              {!isClassifying && <ArrowRight size={20} />}
            </button>
          </div>
        </div>
      )}

      {/* How it works section */}
      <div style={{ paddingBottom: '60px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '24px', color: 'var(--text-dark)' }}>How it works?</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
          
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '2px dashed #10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', backgroundColor: '#f0fdf4' }}>
              <UploadCloud size={24} color="#10B981" />
            </div>
            <h4 style={{ fontWeight: '600', marginBottom: '8px', fontSize: '0.95rem' }}>Upload Images</h4>
            <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', lineHeight: 1.5 }}>Upload a collection<br/>of waste images</p>
          </div>
          
          <div style={{ flex: 1, height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#cbd5e1' }}>
             <ArrowRight size={24} />
          </div>

          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '2px dashed #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', backgroundColor: 'white' }}>
              <ImageIcon size={24} color="#3b82f6" />
            </div>
            <h4 style={{ fontWeight: '600', marginBottom: '8px', fontSize: '0.95rem' }}>AI Processing</h4>
            <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', lineHeight: 1.5 }}>Our AI model will<br/>analyze the images</p>
          </div>

          <div style={{ flex: 1, height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#cbd5e1' }}>
             <ArrowRight size={24} />
          </div>

          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '2px dashed #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', backgroundColor: 'white' }}>
              <Recycle size={24} color="#10B981" />
            </div>
            <h4 style={{ fontWeight: '600', marginBottom: '8px', fontSize: '0.95rem' }}>Classification</h4>
            <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', lineHeight: 1.5 }}>Images are classified<br/>into categories</p>
          </div>

          <div style={{ flex: 1, height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#cbd5e1' }}>
             <ArrowRight size={24} />
          </div>

          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '2px dashed #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', backgroundColor: 'white' }}>
              <CheckCircle2 size={24} color="#6366f1" />
            </div>
            <h4 style={{ fontWeight: '600', marginBottom: '8px', fontSize: '0.95rem' }}>Get Results</h4>
            <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', lineHeight: 1.5 }}>View results and<br/>analytics</p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Home;
