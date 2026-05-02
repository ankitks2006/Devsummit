import React from 'react';
import { Package, Trash2, Recycle, TreePine, Zap, Cpu } from 'lucide-react';

const Categories = () => {
  const categoriesList = [
    { id: 1, name: 'Plastic', desc: 'Bottles, containers, bags, and packaging materials.', icon: <Package size={24} color="#3b82f6" />, color: '#3b82f6', count: 1245 },
    { id: 2, name: 'Organic', desc: 'Food waste, leaves, and biodegradable materials.', icon: <TreePine size={24} color="#10b981" />, color: '#10b981', count: 854 },
    { id: 3, name: 'Paper', desc: 'Cardboard, newspapers, magazines, and office paper.', icon: <Trash2 size={24} color="#f59e0b" />, color: '#f59e0b', count: 642 },
    { id: 4, name: 'Metal', desc: 'Aluminum cans, steel, foil, and metallic objects.', icon: <Recycle size={24} color="#8b5cf6" />, color: '#8b5cf6', count: 421 },
    { id: 5, name: 'Glass', desc: 'Bottles, jars, and broken glass items.', icon: <Package size={24} color="#ec4899" />, color: '#ec4899', count: 289 },
    { id: 6, name: 'E-Waste', desc: 'Electronics, batteries, cables, and circuitry.', icon: <Cpu size={24} color="#14b8a6" />, color: '#14b8a6', count: 112 }
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '40px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '8px', color: 'var(--text-dark)' }}>Waste Categories</h1>
        <p style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>Manage and view information about different supported waste classifications.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
        {categoriesList.map(cat => (
          <div key={cat.id} style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #f3f4f6', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: `${cat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {cat.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '4px' }}>{cat.name}</h3>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-light)', backgroundColor: '#f3f4f6', padding: '2px 8px', borderRadius: '12px', display: 'inline-block' }}>
                    Active
                  </div>
                </div>
              </div>
            </div>
            
            <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', lineHeight: 1.5, flex: 1, marginBottom: '24px' }}>
              {cat.desc}
            </p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #f3f4f6' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Total Items Classified</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>{cat.count.toLocaleString()}</span>
              </div>
              <button style={{ backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-dark)', cursor: 'pointer' }}>
                View Data
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
