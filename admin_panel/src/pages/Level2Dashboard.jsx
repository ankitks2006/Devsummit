import { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { Users, AlertTriangle, CheckCircle, Plus, Shield, Activity, TrendingUp } from 'lucide-react';

export default function Level2Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const [level3Admins, setLevel3Admins] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');

  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchData();
    const socket = io('/');
    socket.on('complaintCreated', () => fetchData());
    socket.on('statusUpdated', () => fetchData());
    socket.on('escalated', () => fetchData());
    return () => socket.disconnect();
  }, []);

  const fetchData = async () => {
    try {
      const [compRes, adminsRes, workRes] = await Promise.all([
        axios.get('/api/complaints/system-complaints', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/admin/sub-admins', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/admin/workers', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setComplaints(compRes.data);
      setLevel3Admins(adminsRes.data);
      setWorkers(workRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const createLevel3Admin = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/sub-admin', {
        name: newAdminName,
        email: newAdminEmail,
        password: newAdminPassword,
        systemType: user.systemType,
        level: 3,
        orgCode: user.orgCode
      }, { headers: { Authorization: `Bearer ${token}` } });
      alert('Level 3 Admin Created!');
      setNewAdminName(''); setNewAdminEmail(''); setNewAdminPassword('');
      fetchData();
    } catch(err) {
      alert('Failed to create Level 3 admin');
    }
  };

  if(loading) return <div className="text-center text-slate-400 mt-10">Loading Data...</div>;

  const pending = complaints.filter(c => c.status === 'Pending').length;
  const inProgress = complaints.filter(c => c.status === 'In Progress').length;
  const escalated = complaints.filter(c => c.status === 'Escalated').length;
  const resolved = complaints.filter(c => c.status === 'Resolved').length;

  // Filter escalated complaints that need L2 attention
  const escalatedComplaints = complaints.filter(c => c.status === 'Escalated');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-card p-6 rounded-xl border border-slate-700/50">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-400">
            {user.systemType} Branch Management
          </h1>
          <p className="text-slate-400 mt-1 flex items-center">
            <Shield size={16} className="mr-2" />
            <span>Level 2 Administrator (Area/Branch Head)</span>
            {user.orgCode && (
              <span className="ml-3 px-2 py-0.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded text-xs font-bold tracking-wide">
                ORG: {user.orgCode}
              </span>
            )}
          </p>
        </div>
      </div>

      {escalatedComplaints.length > 0 && (
        <div className="card border-l-4 border-l-red-500 bg-red-900/20">
          <h2 className="text-lg font-semibold mb-3 text-red-400 flex items-center">
            <TrendingUp className="mr-2" />
            Escalated Complaints - Requires Your Attention
          </h2>
          <div className="space-y-2">
            {escalatedComplaints.map(c => (
              <div key={c._id} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-red-500/30">
                <div>
                  <div className="font-medium text-white">{c.category}</div>
                  <div className="text-xs text-slate-400">{c.description?.substring(0,50)}...</div>
                </div>
                <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs">Needs Resolution</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card border-l-4 border-l-red-500">
           <div className="flex justify-between"><span className="text-slate-400 font-medium">Pending</span> <AlertTriangle className="text-red-500"/></div>
           <h3 className="text-3xl font-bold mt-2 text-white">{pending}</h3>
        </div>
        <div className="card border-l-4 border-l-yellow-500">
           <div className="flex justify-between"><span className="text-slate-400 font-medium">In Progress</span> <Users className="text-yellow-500"/></div>
           <h3 className="text-3xl font-bold mt-2 text-white">{inProgress}</h3>
        </div>
        <div className="card border-l-4 border-l-purple-500">
           <div className="flex justify-between"><span className="text-slate-400 font-medium">Escalated</span> <TrendingUp className="text-purple-500"/></div>
           <h3 className="text-3xl font-bold mt-2 text-white">{escalated}</h3>
        </div>
        <div className="card border-l-4 border-l-emerald-500">
           <div className="flex justify-between"><span className="text-slate-400 font-medium">Resolved</span> <CheckCircle className="text-emerald-500"/></div>
           <h3 className="text-3xl font-bold mt-2 text-white">{resolved}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 card">
          <h2 className="text-xl font-semibold mb-4">All Complaints</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 border-b border-slate-700">
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Assigned To</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {complaints.slice(0, 15).map(c => (
                  <tr key={c._id} className="text-sm border-b border-slate-800/50">
                    <td className="py-3">
                      <p className="text-white font-medium">{c.category}</p>
                      <p className="text-slate-400 text-xs">{c.description?.substring(0,30)}...</p>
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        c.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-400' : 
                        c.status === 'Escalated' ? 'bg-purple-500/20 text-purple-400' :
                        'bg-yellow-500/20 text-yellow-500'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 text-slate-400 text-xs">
                      {c.assignedWorkerId ? `Worker: ${c.assignedWorkerId.substring(0,8)}` : 'Not Assigned'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card border-l-4 border-l-emerald-500">
             <h2 className="text-lg font-semibold mb-3">Create Level 3 Admin</h2>
             <form onSubmit={createLevel3Admin} className="space-y-2">
               <input type="text" placeholder="Admin Name" className="input-field py-1.5 text-sm" value={newAdminName} onChange={e=>setNewAdminName(e.target.value)} required/>
               <input type="email" placeholder="Email" className="input-field py-1.5 text-sm" value={newAdminEmail} onChange={e=>setNewAdminEmail(e.target.value)} required/>
               <input type="password" placeholder="Password" className="input-field py-1.5 text-sm" value={newAdminPassword} onChange={e=>setNewAdminPassword(e.target.value)} required/>
               <button className="btn-primary w-full text-sm py-1.5">Create Level 3 Admin</button>
             </form>
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold mb-3">Level 3 Admins</h2>
            <div className="space-y-2 max-h-48 overflow-auto">
              {level3Admins.length > 0 ? level3Admins.map(admin => (
                <div key={admin._id} className="flex justify-between items-center p-2 bg-slate-800/30 rounded-lg">
                  <div>
                    <div className="font-medium text-white text-sm">{admin.name}</div>
                    <div className="text-xs text-slate-400">{admin.email}</div>
                  </div>
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded text-xs">L3</span>
                </div>
              )) : (
                <div className="text-slate-500 text-sm text-center py-2">No Level 3 admins yet</div>
              )}
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold mb-3">Workers</h2>
            <div className="text-2xl font-bold text-white">{workers.length}</div>
            <div className="text-slate-400 text-sm">registered workers</div>
          </div>
        </div>
      </div>
    </div>
  );
}