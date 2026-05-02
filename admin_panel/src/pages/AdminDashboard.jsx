import { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { Users, AlertTriangle, CheckCircle, Plus, Shield, MapPin, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [workerName, setWorkerName] = useState('');
  const [workerEmail, setWorkerEmail] = useState('');
  const [workerPhone, setWorkerPhone] = useState('');
  const [workerPassword, setWorkerPassword] = useState('');

  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchData();
    const socket = io('/');
    socket.on('complaintCreated', () => fetchData());
    socket.on('statusUpdated', () => fetchData());
    return () => socket.disconnect();
  }, []);

  const fetchData = async () => {
    try {
      const [compRes, workRes] = await Promise.all([
        axios.get('/api/complaints/system-complaints', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/admin/workers', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setComplaints(compRes.data);
      setWorkers(workRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const assignWorker = async (complaintId, workerId) => {
    if(!workerId) return;
    try {
      await axios.put(`/api/complaints/${complaintId}/assign`, { workerId }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (error) {
      alert('Failed to assign worker');
    }
  };

  const createWorker = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/workers', {
        name: workerName,
        email: workerEmail,
        phone: workerPhone,
        password: workerPassword
      }, { headers: { Authorization: `Bearer ${token}` } });
      alert('Worker Created Successfully!');
      setWorkerName(''); setWorkerEmail(''); setWorkerPhone(''); setWorkerPassword('');
      fetchData();
    } catch(err) {
      alert('Failed to create worker.');
    }
  };

  if(loading) return <div className="text-center text-slate-400 mt-10">Loading Data...</div>;

  const pending = complaints.filter(c => c.status === 'Pending').length;
  const inProgress = complaints.filter(c => c.status === 'In Progress').length;
  const resolved = complaints.filter(c => c.status === 'Resolved').length;

  const hotspots = complaints.filter(c => c.location && c.location.lat).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center glass-panel p-8 rounded-3xl border border-slate-700/50 mb-8 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 tracking-tight">
            {user.systemType} Management
          </h1>
          <p className="text-slate-400 mt-2 flex items-center font-medium">
            <Shield size={18} className="mr-2 text-indigo-400" />
            <span>Level 3 Administrator (Area/Department Head)</span>
            {user.orgCode && (
              <span className="ml-4 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg text-xs font-bold tracking-widest shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                ORG: {user.orgCode}
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div className="glass-panel p-7 rounded-3xl border-l-[6px] border-l-red-500 hover:shadow-[0_0_30px_rgba(239,68,68,0.15)] transition-all transform hover:-translate-y-1">
           <div className="flex justify-between items-center mb-4"><span className="text-slate-400 font-bold uppercase tracking-wider text-sm">Pending Issues</span> <AlertTriangle size={24} className="text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]"/></div>
           <h3 className="text-5xl font-black text-white">{pending}</h3>
        </div>
        <div className="glass-panel p-7 rounded-3xl border-l-[6px] border-l-yellow-500 hover:shadow-[0_0_30px_rgba(234,179,8,0.15)] transition-all transform hover:-translate-y-1">
           <div className="flex justify-between items-center mb-4"><span className="text-slate-400 font-bold uppercase tracking-wider text-sm">In Progress</span> <Users size={24} className="text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]"/></div>
           <h3 className="text-5xl font-black text-white">{inProgress}</h3>
        </div>
        <div className="glass-panel p-7 rounded-3xl border-l-[6px] border-l-emerald-500 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] transition-all transform hover:-translate-y-1">
           <div className="flex justify-between items-center mb-4"><span className="text-slate-400 font-bold uppercase tracking-wider text-sm">Resolved</span> <CheckCircle size={24} className="text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]"/></div>
           <h3 className="text-5xl font-black text-white">{resolved}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 glass-panel p-8 rounded-3xl">
          <h2 className="text-2xl font-bold mb-6 text-slate-100 flex items-center"><Clock className="mr-3 text-indigo-400"/> Complaint Queue</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-slate-400 border-b border-slate-700/50 bg-slate-800/30">
                  <th className="pb-4 pt-4 px-4 font-bold uppercase tracking-wider text-xs rounded-tl-xl">Complaint</th>
                  <th className="pb-4 pt-4 px-4 font-bold uppercase tracking-wider text-xs">Status</th>
                  <th className="pb-4 pt-4 px-4 font-bold uppercase tracking-wider text-xs">Assign Worker</th>
                  <th className="pb-4 pt-4 px-4 font-bold uppercase tracking-wider text-xs">Proof</th>
                  <th className="pb-4 pt-4 px-4 font-bold uppercase tracking-wider text-xs rounded-tr-xl">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {complaints.map(c => (
                  <tr key={c._id} className="text-sm border-b border-slate-800/20 hover:bg-slate-800/20 transition-colors">
                    <td className="py-5 px-4">
                      <p className="text-white font-bold text-base mb-1">{c.category}</p>
                      <p className="text-slate-400 text-xs">{c.description?.substring(0,40)}...</p>
                    </td>
                    <td className="py-5 px-4">
                      <span className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide border ${
                        c.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]' : 
                        c.status === 'Escalated' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.1)]' :
                        'bg-yellow-500/10 text-yellow-400 border-yellow-500/20 shadow-[0_0_10px_rgba(234,179,8,0.1)]'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-5 px-4">
                      {c.status === 'Resolved' ? (
                        <span className="text-slate-500 text-xs font-semibold px-2 py-1 bg-slate-800/50 rounded-md">ID: {c.assignedWorkerId?.substring(0,8)}</span>
                      ) : (
                        <select 
                          className="bg-slate-800/60 border border-slate-600/50 text-slate-200 rounded-lg px-3 py-2 outline-none text-xs w-40 focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium"
                          onChange={(e) => assignWorker(c._id, e.target.value)}
                          defaultValue={c.assignedWorkerId || ''}
                        >
                          <option value="" disabled>Auto-select / Manual</option>
                          {workers.map(w => <option key={w._id} value={w._id}>{w.name}</option>)}
                        </select>
                      )}
                    </td>
                    <td className="py-5 px-4">
                      {c.proofImage ? (
                        <a href={c.proofImage} target="_blank" rel="noreferrer" className="inline-block px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20 text-xs font-bold transition-all shadow-[0_0_10px_rgba(59,130,246,0.1)]">View Proof</a>
                      ) : <span className="text-slate-600 text-xs font-medium px-2 py-1 bg-slate-800/30 rounded-md">N/A</span>}
                    </td>
                    <td className="py-5 px-4 text-slate-400 text-xs font-medium">
                      {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card border-l-4 border-l-orange-500">
             <h2 className="text-lg font-semibold mb-3">Add Worker</h2>
             <form onSubmit={createWorker} className="space-y-2">
               <input type="text" placeholder="Name" className="input-field py-1.5 text-sm" value={workerName} onChange={e=>setWorkerName(e.target.value)} required/>
               <input type="email" placeholder="Email" className="input-field py-1.5 text-sm" value={workerEmail} onChange={e=>setWorkerEmail(e.target.value)} required/>
               <input type="text" placeholder="Phone" className="input-field py-1.5 text-sm" value={workerPhone} onChange={e=>setWorkerPhone(e.target.value)} required/>
               <input type="password" placeholder="Password" className="input-field py-1.5 text-sm" value={workerPassword} onChange={e=>setWorkerPassword(e.target.value)} required/>
               <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg w-full py-1.5 text-sm transition-colors">Register Worker</button>
             </form>
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold mb-3">Your Workers</h2>
            <div className="space-y-2 max-h-48 overflow-auto">
              {workers.length > 0 ? workers.map(w => (
                <div key={w._id} className="flex justify-between items-center p-2 bg-slate-800/30 rounded-lg">
                  <div>
                    <div className="font-medium text-white text-sm">{w.name}</div>
                    <div className="text-xs text-slate-400">{w.phone}</div>
                  </div>
                  <span className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded text-xs">Active</span>
                </div>
              )) : (
                <div className="text-slate-500 text-sm text-center py-2">No workers yet</div>
              )}
            </div>
          </div>

          <div className="card">
             <h2 className="text-lg font-semibold mb-4 text-emerald-400">Hotspot Map</h2>
             <div className="bg-slate-800/30 p-4 rounded-lg space-y-2 border border-slate-700 h-48 overflow-auto">
               {hotspots.length > 0 ? hotspots.map(h => (
                 <div key={h._id} className="text-xs text-slate-300 flex justify-between border-b border-slate-700/50 pb-1">
                   <span>{h.category}</span>
                   <a className="text-blue-400" href={`https://www.google.com/maps/search/?api=1&query=${h.location.lat},${h.location.lng}`} target="_blank" rel="noreferrer">
                     <MapPin size={12} className="inline" />
                   </a>
                 </div>
               )) : <div className="text-slate-500 text-sm">No location data</div>}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
