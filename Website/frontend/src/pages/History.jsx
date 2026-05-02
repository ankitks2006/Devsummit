import React, { useState } from 'react';
import { Search, Filter, Download, MoreVertical, Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react';

const History = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const historyData = [
    { id: 101, image: 'water_bottle_01.jpg', category: 'Plastic', confidence: 98.2, date: 'May 20, 2024', time: '10:30 AM', status: 'Success', color: '#3b82f6' },
    { id: 102, image: 'banana_peel.jpg', category: 'Organic', confidence: 95.7, date: 'May 20, 2024', time: '09:15 AM', status: 'Success', color: '#10b981' },
    { id: 103, image: 'cardboard_box.jpg', category: 'Paper', confidence: 91.4, date: 'May 20, 2024', time: '08:45 AM', status: 'Success', color: '#f59e0b' },
    { id: 104, image: 'coke_can.jpg', category: 'Metal', confidence: 99.1, date: 'May 19, 2024', time: '06:30 PM', status: 'Success', color: '#8b5cf6' },
    { id: 105, image: 'wine_bottle.jpg', category: 'Glass', confidence: 94.5, date: 'May 19, 2024', time: '05:10 PM', status: 'Success', color: '#ec4899' },
    { id: 106, image: 'blurry_image_44.jpg', category: 'Unknown', confidence: 42.1, date: 'May 19, 2024', time: '02:20 PM', status: 'Review Needed', color: '#ef4444' },
    { id: 107, image: 'plastic_bag.jpg', category: 'Plastic', confidence: 96.0, date: 'May 18, 2024', time: '11:45 AM', status: 'Success', color: '#3b82f6' },
    { id: 108, image: 'apple_core.jpg', category: 'Organic', confidence: 97.3, date: 'May 18, 2024', time: '09:30 AM', status: 'Success', color: '#10b981' },
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '40px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '8px', color: 'var(--text-dark)' }}>Classification History</h1>
          <p style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>View and manage all your past waste classification results.</p>
        </div>
        
        <button style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '10px 16px', borderRadius: '8px', fontWeight: '500', color: 'var(--text-dark)', cursor: 'pointer', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Controls / Filters Row */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', backgroundColor: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #f3f4f6' }}>
        
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={18} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input 
            type="text" 
            placeholder="Search by image name or ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '10px 10px 10px 36px', border: '1px solid #e5e7eb', borderRadius: '8px', outline: 'none', fontSize: '0.9rem' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '8px 12px' }}>
            <Filter size={16} color="#6b7280" />
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ border: 'none', outline: 'none', backgroundColor: 'transparent', fontSize: '0.9rem', color: 'var(--text-dark)', cursor: 'pointer' }}
            >
              <option value="All">All Categories</option>
              <option value="Plastic">Plastic</option>
              <option value="Organic">Organic</option>
              <option value="Paper">Paper</option>
              <option value="Metal">Metal</option>
              <option value="Glass">Glass</option>
            </select>
          </div>

          <select style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '10px 12px', outline: 'none', fontSize: '0.9rem', color: 'var(--text-dark)', cursor: 'pointer', backgroundColor: 'white' }}>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #f3f4f6', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb', textAlign: 'left', color: '#6b7280' }}>
              <th style={{ padding: '16px 24px', fontWeight: '500' }}>Image File</th>
              <th style={{ padding: '16px 24px', fontWeight: '500' }}>Detected Category</th>
              <th style={{ padding: '16px 24px', fontWeight: '500' }}>Confidence Score</th>
              <th style={{ padding: '16px 24px', fontWeight: '500' }}>Date & Time</th>
              <th style={{ padding: '16px 24px', fontWeight: '500' }}>Status</th>
              <th style={{ padding: '16px 24px', fontWeight: '500', textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {historyData.map((item, index) => (
              <tr key={item.id} style={{ borderBottom: index === historyData.length - 1 ? 'none' : '1px solid #f3f4f6', transition: 'background-color 0.15s' }}>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ImageIcon size={20} color="#9ca3af" />
                    </div>
                    <div>
                      <div style={{ fontWeight: '500', color: 'var(--text-dark)' }}>{item.image}</div>
                      <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>ID: #{item.id}</div>
                    </div>
                  </div>
                </td>
                
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '600', backgroundColor: `${item.color}15`, color: item.color }}>
                    {item.category}
                  </span>
                </td>
                
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ flex: 1, height: '6px', backgroundColor: '#f3f4f6', borderRadius: '3px', overflow: 'hidden', width: '80px' }}>
                      <div style={{ width: `${item.confidence}%`, height: '100%', backgroundColor: item.confidence > 90 ? '#10b981' : item.confidence > 75 ? '#f59e0b' : '#ef4444', borderRadius: '3px' }}></div>
                    </div>
                    <span style={{ fontWeight: '500', color: 'var(--text-dark)', width: '40px' }}>{item.confidence}%</span>
                  </div>
                </td>
                
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ color: 'var(--text-dark)' }}>{item.date}</div>
                  <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{item.time}</div>
                </td>
                
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.status === 'Success' ? '#10b981' : '#f59e0b' }}></div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{item.status}</span>
                  </div>
                </td>

                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}>
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderTop: '1px solid #f3f4f6', backgroundColor: '#fafafa' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
            Showing <span style={{ fontWeight: '600', color: 'var(--text-dark)' }}>1</span> to <span style={{ fontWeight: '600', color: 'var(--text-dark)' }}>8</span> of <span style={{ fontWeight: '600', color: 'var(--text-dark)' }}>124</span> results
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #e5e7eb', backgroundColor: 'white', cursor: 'pointer', color: '#9ca3af' }}>
              <ChevronLeft size={16} />
            </button>
            <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '6px', border: '1px solid var(--primary)', backgroundColor: 'var(--primary)', cursor: 'pointer', color: 'white', fontWeight: '500', fontSize: '0.85rem' }}>
              1
            </button>
            <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #e5e7eb', backgroundColor: 'white', cursor: 'pointer', color: 'var(--text-dark)', fontWeight: '500', fontSize: '0.85rem' }}>
              2
            </button>
            <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #e5e7eb', backgroundColor: 'white', cursor: 'pointer', color: 'var(--text-dark)', fontWeight: '500', fontSize: '0.85rem' }}>
              3
            </button>
            <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #e5e7eb', backgroundColor: 'white', cursor: 'pointer', color: '#9ca3af' }}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default History;
