import { useState } from 'react';
import { Save, Bell, Lock, Key, Globe, Shield } from 'lucide-react';

export default function Settings() {
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const [activeTab, setActiveTab] = useState('account');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSuccessMsg('Settings saved successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 flex flex-col justify-center animate-in slide-in-from-bottom">
      <div className="mb-2">
        <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
          Settings
        </h1>
        <p className="text-slate-400 mt-2">Manage your account preferences and security configuration.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 space-y-2">
          <button 
            onClick={() => setActiveTab('account')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'account' 
                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Shield size={20} /> Account Security
          </button>
          
          <button 
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'notifications' 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Bell size={20} /> Notifications
          </button>
          
          <button 
            onClick={() => setActiveTab('preferences')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'preferences' 
                ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Globe size={20} /> Preferences
          </button>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          <div className="card p-8 bg-slate-900 shadow-xl border border-slate-800 rounded-3xl relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none"></div>
            
            {successMsg && (
              <div className="mb-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-3 rounded-lg flex items-center gap-3 animate-in fade-in relative z-10 w-full">
                <Shield size={18} /> {successMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-6 relative z-10">
              {activeTab === 'account' && (
                <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                  <h2 className="text-xl font-bold text-slate-200 flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
                    <Key size={20} className="text-blue-400" /> Change Password
                  </h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Current Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock size={18} className="text-slate-500" />
                      </div>
                      <input type="password" placeholder="Enter current password" className="input-field pl-10" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">New Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Key size={18} className="text-slate-500" />
                      </div>
                      <input type="password" placeholder="Enter new password" className="input-field pl-10" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Confirm New Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Key size={18} className="text-slate-500" />
                      </div>
                      <input type="password" placeholder="Re-enter new password" className="input-field pl-10" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                  <h2 className="text-xl font-bold text-slate-200 flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
                    <Bell size={20} className="text-emerald-400" /> Alert Preferences
                  </h2>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 cursor-pointer hover:bg-slate-800 transition-colors">
                      <div>
                        <p className="font-medium text-slate-200">Email Notifications</p>
                        <p className="text-sm text-slate-400">Receive alerts when tasks are assigned</p>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 accent-emerald-500 rounded border-slate-700 bg-slate-900" />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 cursor-pointer hover:bg-slate-800 transition-colors">
                      <div>
                        <p className="font-medium text-slate-200">Push Notifications</p>
                        <p className="text-sm text-slate-400">Receive push alerts in your browser</p>
                      </div>
                      <input type="checkbox" defaultChecked className="w-5 h-5 accent-emerald-500 rounded border-slate-700 bg-slate-900" />
                    </label>
                  </div>
                </div>
              )}

              {activeTab === 'preferences' && (
                <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                  <h2 className="text-xl font-bold text-slate-200 flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
                    <Globe size={20} className="text-purple-400" /> System Preferences
                  </h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Language</label>
                    <select className="input-field w-full appearance-none">
                      <option value="en">English (US)</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Timezone</label>
                    <select className="input-field w-full appearance-none">
                      <option value="utc">UTC (Universal Coordinated Time)</option>
                      <option value="est">EST (Eastern Standard Time)</option>
                      <option value="pst">PST (Pacific Standard Time)</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="pt-6 border-t border-slate-800 flex justify-end">
                <button type="submit" className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-6 py-2.5 rounded-lg shadow-lg shadow-blue-500/20 border border-blue-500/50 font-medium transition-all active:scale-95">
                  <Save size={18} /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
