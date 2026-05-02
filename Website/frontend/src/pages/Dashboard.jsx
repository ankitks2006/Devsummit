import React from 'react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { Image as ImageIcon, Trash2, Recycle, TreePine, TrendingUp, Cloud, Zap, Leaf } from 'lucide-react';

const Dashboard = () => {
  const pieData = [
    { name: 'Plastic', value: 35, color: '#3b82f6' },
    { name: 'Paper', value: 20, color: '#f59e0b' },
    { name: 'Organic', value: 18, color: '#10b981' },
    { name: 'Metal', value: 12, color: '#8b5cf6' },
    { name: 'Glass', value: 8, color: '#ec4899' },
    { name: 'E-Waste', value: 5, color: '#14b8a6' },
    { name: 'Others', value: 2, color: '#9ca3af' },
  ];

  const lineData = [
    { name: 'Mon', value: 100 },
    { name: 'Tue', value: 150 },
    { name: 'Wed', value: 120 },
    { name: 'Thu', value: 300 },
    { name: 'Fri', value: 250 },
    { name: 'Sat', value: 180 },
    { name: 'Sun', value: 350 },
  ];

  const recentClassifications = [
    { id: 1, image: 'plastic_bottles.jpg', category: 'Plastic', confidence: 96, date: '20 May, 10:30 AM', color: '#3b82f6' },
    { id: 2, image: 'food_waste.jpg', category: 'Organic', confidence: 93, date: '20 May, 09:15 AM', color: '#10b981' },
    { id: 3, image: 'cardboard.jpg', category: 'Paper', confidence: 91, date: '20 May, 08:45 AM', color: '#f59e0b' },
    { id: 4, image: 'metal_cans.jpg', category: 'Metal', confidence: 95, date: '19 May, 06:30 PM', color: '#8b5cf6' },
    { id: 5, image: 'glass_bottles.jpg', category: 'Glass', confidence: 94, date: '19 May, 05:10 PM', color: '#ec4899' },
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '8px', color: 'var(--text-dark)' }}>Dashboard</h1>
        <p style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>Overview of your waste classification</p>
      </div>

      {/* Top Stats Row (4 cards) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '24px' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)', border: '1px solid #f3f4f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: '500' }}>Total Images<br/>Processed</div>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ImageIcon size={20} color="#6366f1" />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-dark)', marginBottom: '8px' }}>1,248</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: '600' }}>+18% <span style={{ color: 'var(--text-light)', fontWeight: '400' }}>from last month</span></div>
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)', border: '1px solid #f3f4f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: '500' }}>Total Items<br/>Detected</div>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Trash2 size={20} color="#ef4444" />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-dark)', marginBottom: '8px' }}>3,567</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: '600' }}>+22% <span style={{ color: 'var(--text-light)', fontWeight: '400' }}>from last month</span></div>
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)', border: '1px solid #f3f4f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: '500' }}>Recyclable<br/>Items</div>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Recycle size={20} color="#22c55e" />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-dark)', marginBottom: '8px' }}>72%</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: '600' }}>+15% <span style={{ color: 'var(--text-light)', fontWeight: '400' }}>from last month</span></div>
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)', border: '1px solid #f3f4f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ color: 'var(--text-light)', fontSize: '0.85rem', fontWeight: '500' }}>Organic<br/>Items</div>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TreePine size={20} color="#f59e0b" />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-dark)', marginBottom: '8px' }}>18%</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: '600' }}>+8% <span style={{ color: 'var(--text-light)', fontWeight: '400' }}>from last month</span></div>
        </div>
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
        
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #f3f4f6' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '24px', color: 'var(--text-dark)' }}>Waste Category Distribution</h3>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '200px', height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={2} dataKey="value" stroke="none">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1, paddingLeft: '24px' }}>
              {pieData.map(item => (
                <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '3px', backgroundColor: item.color }}></div>
                    <span style={{ color: 'var(--text-light)' }}>{item.name}</span>
                  </div>
                  <span style={{ fontWeight: '600', color: 'var(--text-dark)' }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #f3f4f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-dark)' }}>Classification Trend</h3>
            <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #e5e7eb', outline: 'none', fontSize: '0.85rem', color: 'var(--text-light)', backgroundColor: 'white' }}>
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <div style={{ height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: 'white' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tables and Categories Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '24px' }}>
        
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #f3f4f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
             <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-dark)' }}>Recent Classifications</h3>
             <a href="#" style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none' }}>View All</a>
          </div>
          
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ color: '#9ca3af', borderBottom: '1px solid #f3f4f6', textAlign: 'left' }}>
                <th style={{ paddingBottom: '12px', fontWeight: '500' }}>Image</th>
                <th style={{ paddingBottom: '12px', fontWeight: '500' }}>Category</th>
                <th style={{ paddingBottom: '12px', fontWeight: '500' }}>Confidence</th>
                <th style={{ paddingBottom: '12px', fontWeight: '500' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentClassifications.map(item => (
                <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '12px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ImageIcon size={18} color="#9ca3af" />
                    </div>
                    <span style={{ fontWeight: '600', color: 'var(--text-dark)' }}>{item.image}</span>
                  </td>
                  <td style={{ padding: '12px 0' }}>
                    <span style={{ color: item.color, fontWeight: '600' }}>{item.category}</span>
                  </td>
                  <td style={{ padding: '12px 0', fontWeight: '500', color: 'var(--text-dark)' }}>{item.confidence}%</td>
                  <td style={{ padding: '12px 0', color: 'var(--text-light)' }}>{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #f3f4f6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
             <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-dark)' }}>Top Categories</h3>
             <a href="#" style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none' }}>View All</a>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
             {pieData.slice(0, 6).map(item => (
               <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem' }}>
                  <span style={{ width: '60px', color: 'var(--text-dark)', fontWeight: '500' }}>{item.name}</span>
                  <div style={{ flex: 1, height: '6px', backgroundColor: '#f3f4f6', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${item.value}%`, height: '100%', backgroundColor: item.color, borderRadius: '3px' }}></div>
                  </div>
                  <span style={{ fontWeight: '600', width: '30px', textAlign: 'right', color: 'var(--text-dark)' }}>{item.value}%</span>
               </div>
             ))}
          </div>
        </div>

      </div>

      {/* Environmental Impact Row */}
      <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #f3f4f6' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '20px' }}>Environmental Impact</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Cloud size={24} color="#10b981" />
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>125.6 kg</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>CO₂ Saved <br/>This Month</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Trash2 size={24} color="#10b981" />
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>312.4 kg</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Waste Diverted <br/>This Month</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TreePine size={24} color="#10b981" />
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>12</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Trees Saved <br/>This Month</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#fffbeb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={24} color="#f59e0b" />
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>245 kWh</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Energy Saved <br/>This Month</div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Dashboard;
