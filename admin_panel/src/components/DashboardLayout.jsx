import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User, LayoutDashboard, Settings, Video } from 'lucide-react';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const userName = JSON.parse(localStorage.getItem('user'))?.name || 'User';
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-darker flex text-slate-200 relative overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[40%] bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Sidebar - Glassmorphic */}
      <aside className="w-72 glass-panel border-r border-slate-700/50 flex flex-col z-20 m-4 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-slate-700/30">
          <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 drop-shadow-lg tracking-tight">
            CleanCity
          </h1>
          <p className="text-slate-400 text-sm mt-2 font-medium tracking-wide placeholder-opacity-70">Management Portal</p>
        </div>
        
        <nav className="flex-1 p-6 space-y-3">
          <button 
            onClick={() => navigate(role === 'ADMIN' ? 'admin' : 'worker')}
            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl font-bold transition-all duration-300 ${
              location.pathname.includes('admin') || location.pathname.includes('worker') && !location.pathname.includes('settings') && !location.pathname.includes('profile') && !location.pathname.includes('live')
                ? 'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
            }`}
          >
            <LayoutDashboard size={22} className={location.pathname.includes('admin') && !location.pathname.includes('live') ? "text-blue-400" : ""} /> Dashboard
          </button>
          
          <button 
            onClick={() => navigate('live')}
            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl font-bold transition-all duration-300 ${
              location.pathname.includes('live')
                ? 'bg-gradient-to-r from-red-500/20 to-orange-500/20 text-red-400 border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.15)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
            }`}
          >
            <Video size={22} className={location.pathname.includes('live') ? "text-red-400" : ""} /> Live Cameras
          </button>

          <button 
            onClick={() => navigate('settings')}
            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl font-bold transition-all duration-300 ${
              location.pathname.includes('settings')
                ? 'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
            }`}
          >
            <Settings size={22} className={location.pathname.includes('settings') ? "text-blue-400" : ""} /> Settings
          </button>
        </nav>

        <div className="p-6 border-t border-slate-700/30 bg-slate-900/30">
          <div className="flex items-center gap-4 px-4 py-3 mb-3 text-slate-300 bg-slate-800/40 rounded-xl border border-slate-700/50">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <User size={20} className="text-white" /> 
            </div>
            <span className="font-bold truncate text-[15px]">{userName}</span>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 px-5 py-3.5 text-red-400 hover:text-white hover:bg-red-500 rounded-xl font-bold transition-all duration-300 border border-red-500/20 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto z-10 flex flex-col pt-4 pr-4 pb-4">
        <header className="h-20 border border-slate-700/40 rounded-2xl flex items-center justify-between px-8 bg-glass backdrop-blur-xl shadow-lg shadow-black/20 sticky top-0 z-30 mb-6">
          <h2 className="font-bold text-xl text-slate-100 tracking-wide">Overview</h2>
          <div className="flex items-center gap-5">
            <div className="h-10 w-10 rounded-full bg-slate-800/80 border border-slate-600/50 flex flex-col justify-center items-center shadow-lg hover:shadow-cyan-500/20 transition-all cursor-pointer" onClick={() => navigate('profile')} title="View Profile">
               <User size={18} className="text-cyan-400" />
            </div>
          </div>
        </header>
        <div className="flex-1 rounded-3xl overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
