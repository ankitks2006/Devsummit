import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Download, Calendar, Filter } from 'lucide-react';

const Reports = () => {
  const volumeData = [
    { name: 'Jan', plastic: 400, organic: 240, paper: 240 },
    { name: 'Feb', plastic: 300, organic: 139, paper: 221 },
    { name: 'Mar', plastic: 200, organic: 980, paper: 229 },
    { name: 'Apr', plastic: 278, organic: 390, paper: 200 },
    { name: 'May', plastic: 189, organic: 480, paper: 218 },
    { name: 'Jun', plastic: 239, organic: 380, paper: 250 },
    { name: 'Jul', plastic: 349, organic: 430, paper: 210 },
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '40px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '8px', color: 'var(--text-dark)' }}>Detailed Reports</h1>
          <p style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>Analyze waste classification trends and export data.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '10px 16px', borderRadius: '8px', fontWeight: '500', color: 'var(--text-dark)', cursor: 'pointer' }}>
            <Calendar size={16} />
            This Year
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--primary)', border: 'none', padding: '10px 16px', borderRadius: '8px', fontWeight: '500', color: 'white', cursor: 'pointer' }}>
            <Download size={16} />
            Generate PDF
          </button>
        </div>
      </div>

      {/* Main Chart */}
      <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #f3f4f6', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-dark)' }}>Classification Volume over Time</h3>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-light)', cursor: 'pointer' }}>
            <Filter size={16} />
            Filter Categories
          </button>
        </div>
        
        <div style={{ height: '350px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={volumeData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPlastic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <RechartsTooltip />
              <Area type="monotone" dataKey="plastic" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPlastic)" />
              <Area type="monotone" dataKey="organic" stroke="#10b981" fillOpacity={1} fill="url(#colorOrganic)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #f3f4f6' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '24px' }}>Accuracy by Category</h3>
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <RechartsTooltip />
                <Bar dataKey="paper" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #f3f4f6' }}>
           <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-dark)', marginBottom: '24px' }}>Automated Reports</h3>
           <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '24px', lineHeight: 1.5 }}>
             Schedule automated reports to be sent directly to your email on a weekly or monthly basis.
           </p>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
               <div>
                 <div style={{ fontWeight: '600', color: 'var(--text-dark)', marginBottom: '4px' }}>Weekly Summary</div>
                 <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Sent every Monday at 9:00 AM</div>
               </div>
               <div style={{ width: '44px', height: '24px', backgroundColor: 'var(--primary)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
                 <div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '2px', right: '2px' }}></div>
               </div>
             </div>

             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
               <div>
                 <div style={{ fontWeight: '600', color: 'var(--text-dark)', marginBottom: '4px' }}>Monthly Deep-Dive</div>
                 <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Sent on the 1st of every month</div>
               </div>
               <div style={{ width: '44px', height: '24px', backgroundColor: '#e5e7eb', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
                 <div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '2px', left: '2px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}></div>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
