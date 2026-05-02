import { User, Mail, Shield, BadgeCheck, Phone } from 'lucide-react';

export default function Profile() {
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const role = localStorage.getItem('role') || 'User';

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in slide-in-from-bottom flex flex-col justify-center mt-10">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
          User Profile
        </h1>
      </div>

      <div className="card p-8 bg-slate-900 shadow-xl border border-slate-800 rounded-3xl relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-blue-500/10 to-transparent"></div>

        <div className="flex flex-col items-center relative z-10">
          <div className="w-28 h-28 bg-slate-800 rounded-full flex items-center justify-center border-4 border-slate-700 mb-5 shadow-lg shadow-black/40 text-slate-400">
             <User size={56} />
          </div>
          <h2 className="text-3xl font-bold text-slate-100 tracking-wide">{user.name || 'Unknown User'}</h2>
          <div className="flex items-center gap-2 mt-3 text-emerald-400 bg-emerald-500/10 px-4 py-1.5 rounded-full text-sm font-semibold border border-emerald-500/20 shadow-sm shadow-emerald-900/20">
            <Shield size={16} /> {role}
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 w-full px-6">
          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 transition-all hover:bg-slate-800">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                <Mail size={24} className="text-blue-400" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Email Address</p>
                <p className="font-medium text-slate-200 text-lg">{user.email || 'Not Provided'}</p>
              </div>
            </div>

            {user.phone && (
              <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 transition-all hover:bg-slate-800">
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                  <Phone size={24} className="text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Phone</p>
                  <p className="font-medium text-slate-200 text-lg">{user.phone}</p>
                </div>
              </div>
            )}
          </div>
          
          <div className="space-y-6">
             <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 transition-all hover:bg-slate-800">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                <BadgeCheck size={24} className="text-purple-400" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Status</p>
                <p className="font-medium text-slate-200 text-lg capitalize">{user.status || 'Active'}</p>
              </div>
            </div>
            
            {user.organizationCode && (
              <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 transition-all hover:bg-slate-800">
                <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                  <Shield size={24} className="text-amber-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Organization Code</p>
                  <p className="font-medium text-amber-200 text-lg">{user.organizationCode}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
