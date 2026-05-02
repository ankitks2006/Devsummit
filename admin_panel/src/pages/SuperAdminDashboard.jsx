import { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { Building2, Users, Shield, Plus, Activity } from 'lucide-react';

export default function SuperAdminDashboard() {
  const [organizations, setOrganizations] = useState([]);
  const [level1Admins, setLevel1Admins] = useState([]);
  const [stats, setStats] = useState({ totalOrgs: 0, totalAdmins: 0, totalComplaints: 0 });
  const [loading, setLoading] = useState(true);
  
  const [newOrgName, setNewOrgName] = useState('');
  const [newOrgCode, setNewOrgCode] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');

  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchData();
    const socket = io('/');
    socket.on('adminCreated', () => fetchData());
    return () => socket.disconnect();
  }, []);

  const fetchData = async () => {
    try {
      const [orgsRes, adminsRes, statsRes] = await Promise.all([
        axios.get('/api/codes', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/admin/sub-admins', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setOrganizations(orgsRes.data);
      setLevel1Admins(adminsRes.data);
      setStats(statsRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const createOrganization = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/codes', {
        systemType: 'ORG',
        name: newOrgName,
        code: newOrgCode
      }, { headers: { Authorization: `Bearer ${token}` } });
      alert('Organization Created!');
      setNewOrgName(''); setNewOrgCode('');
      fetchData();
    } catch(err) {
      alert('Failed to create organization');
    }
  };

  const createLevel1Admin = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/sub-admin', {
        name: newAdminName,
        email: newAdminEmail,
        password: newAdminPassword,
        systemType: 'ORG',
        level: 1,
        orgCode: newOrgCode
      }, { headers: { Authorization: `Bearer ${token}` } });
      alert('Level 1 Admin Created!');
      setNewAdminName(''); setNewAdminEmail(''); setNewAdminPassword('');
      fetchData();
    } catch(err) {
      alert('Failed to create Level 1 admin');
    }
  };

  if(loading) return <div className="text-center text-slate-400 mt-10">Loading Data...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center glass-panel p-8 rounded-3xl border border-slate-700/50 mb-8 relative overflow-hidden">
        <div className="absolute w-72 h-72 bg-purple-500/10 rounded-full blur-[80px] -right-10 -top-20 z-0"></div>
        <div className="absolute w-72 h-72 bg-pink-500/10 rounded-full blur-[80px] -left-10 -bottom-20 z-0"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 tracking-tight">
            CivicLens Super Admin
          </h1>
          <p className="text-slate-400 mt-2 flex items-center font-medium">
            <Shield size={18} className="mr-2 text-purple-400" />
            <span>Super Administrator - System Owner</span>
          </p>
        </div>
        <div className="flex gap-6 relative z-10">
          <div className="text-center px-6 py-4 bg-slate-800/40 backdrop-blur-md rounded-2xl border border-slate-600/30 shadow-lg">
            <Building2 className="mx-auto text-purple-400 mb-2 drop-shadow-[0_0_8px_rgba(192,132,252,0.8)]" size={24} />
            <div className="text-3xl font-black text-white">{stats.totalOrgs || organizations.length}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Organizations</div>
          </div>
          <div className="text-center px-6 py-4 bg-slate-800/40 backdrop-blur-md rounded-2xl border border-slate-600/30 shadow-lg">
            <Users className="mx-auto text-pink-400 mb-2 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]" size={24} />
            <div className="text-3xl font-black text-white">{stats.totalAdmins}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Admins</div>
          </div>
          <div className="text-center px-6 py-4 bg-slate-800/40 backdrop-blur-md rounded-2xl border border-slate-600/30 shadow-lg">
            <Activity className="mx-auto text-emerald-400 mb-2 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]" size={24} />
            <div className="text-3xl font-black text-white">{stats.totalComplaints}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Complaints</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
        <div className="glass-panel p-8 rounded-3xl border-l-[6px] border-l-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all">
          <h2 className="text-xl font-bold mb-5 flex items-center text-slate-200">
            <Building2 className="mr-3 text-purple-400" size={22} />
            Create New Organization
          </h2>
          <form onSubmit={createOrganization} className="space-y-4">
            <input 
              type="text" 
              placeholder="Organization Name" 
              className="input-field" 
              value={newOrgName} 
              onChange={e=>setNewOrgName(e.target.value)} 
              required
            />
            <input 
              type="text" 
              placeholder="Organization Code (Unique)" 
              className="input-field" 
              value={newOrgCode} 
              onChange={e=>setNewOrgCode(e.target.value)} 
              required
            />
            <button className="btn-primary w-full">
              <Plus size={18} className="inline mr-2" />
              Create Organization
            </button>
          </form>
        </div>

        <div className="glass-panel p-8 rounded-3xl border-l-[6px] border-l-pink-500 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)] transition-all">
          <h2 className="text-xl font-bold mb-5 flex items-center text-slate-200">
            <Shield className="mr-3 text-pink-400" size={22} />
            Create Level 1 Admin <span className="text-sm font-medium text-slate-400 ml-2">(Org Head)</span>
          </h2>
          <form onSubmit={createLevel1Admin} className="space-y-4">
            <input 
              type="text" 
              placeholder="Admin Name" 
              className="input-field" 
              value={newAdminName} 
              onChange={e=>setNewAdminName(e.target.value)} 
              required
            />
            <input 
              type="text" 
              placeholder="Organization Code" 
              className="input-field" 
              value={newOrgCode} 
              onChange={e=>setNewOrgCode(e.target.value)} 
              required
            />
            <input 
              type="email" 
              placeholder="Email" 
              className="input-field" 
              value={newAdminEmail} 
              onChange={e=>setNewAdminEmail(e.target.value)} 
              required
            />
            <input 
              type="password" 
              placeholder="Password" 
              className="input-field" 
              value={newAdminPassword} 
              onChange={e=>setNewAdminPassword(e.target.value)} 
              required
            />
            <button className="btn-primary w-full bg-pink-600 hover:bg-pink-700">
              <Plus size={18} className="inline mr-2" />
              Create Level 1 Admin
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="glass-panel p-8 rounded-3xl">
          <h2 className="text-xl font-bold mb-5 text-slate-200">Organizations Directory</h2>
          <div className="space-y-2 max-h-64 overflow-auto">
            {organizations.length > 0 ? organizations.map(org => (
              <div key={org._id} className="flex justify-between items-center p-3 bg-slate-800/30 rounded-lg border border-slate-700">
                <div>
                  <div className="font-medium text-white">{org.name}</div>
                  <div className="text-xs text-slate-400">Code: {org.code}</div>
                </div>
                <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs">Active</span>
              </div>
            )) : (
              <div className="text-slate-500 text-center py-4">No organizations created yet</div>
            )}
          </div>
        </div>

        <div className="glass-panel p-8 rounded-3xl">
          <h2 className="text-xl font-bold mb-5 text-slate-200">Level 1 Administrators</h2>
          <div className="space-y-2 max-h-64 overflow-auto">
            {level1Admins.length > 0 ? level1Admins.map(admin => (
              <div key={admin._id} className="flex justify-between items-center p-3 bg-slate-800/30 rounded-lg border border-slate-700">
                <div>
                  <div className="font-medium text-white">{admin.name}</div>
                  <div className="text-xs text-slate-400">{admin.email}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">{admin.orgCode}</div>
                  <span className="px-2 py-1 bg-pink-500/20 text-pink-400 rounded text-xs">Level 1</span>
                </div>
              </div>
            )) : (
              <div className="text-slate-500 text-center py-4">No Level 1 admins created yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}