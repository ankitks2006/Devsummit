import { useState, useEffect } from 'react';
import { Shield, Video, AlertTriangle, Power, PowerOff } from 'lucide-react';
import axios from 'axios';
import { io } from 'socket.io-client';

export default function LiveCamera() {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');
  const [isActive, setIsActive] = useState(true);
  const [logs, setLogs] = useState([]);
  
  const cameraUrl = `http://127.0.0.1:8001/live`; 

  useEffect(() => {
    fetchLogs();
    const socket = io('/');
    socket.on('complaintCreated', () => {
      fetchLogs();
    });
    return () => socket.disconnect();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await axios.get('/api/complaints/system-complaints', { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      // We only want the most recent 'Garbage' complaints as they represent detections
      const recentDetections = res.data
        .filter(c => c.category && c.category.toLowerCase().includes('garbage') || c.category.toLowerCase().includes('cardboard') || c.category.toLowerCase().includes('plastic'))
        .sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 10);
      setLogs(recentDetections);
    } catch(err) {
      console.error('Failed to fetch detection logs', err);
    }
  };

  const toggleCamera = () => {
    setIsActive(!isActive);
    // Note: If your Python server has a /stop or /start endpoint, you can call it here:
    // axios.post(`http://127.0.0.1:8001/${isActive ? 'stop' : 'start'}`);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto h-full flex flex-col">
      <div className="flex justify-between items-center glass-panel p-8 rounded-3xl border border-slate-700/50 mb-2 relative overflow-hidden shrink-0">
        <div className="absolute w-72 h-72 bg-red-500/10 rounded-full blur-[80px] -right-10 -top-20 z-0 pointer-events-none"></div>
        <div className="absolute w-72 h-72 bg-orange-500/10 rounded-full blur-[80px] -left-10 -bottom-20 z-0 pointer-events-none"></div>
        
        <div className="relative z-10 flex-1">
          <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-orange-400 to-amber-500 tracking-tight flex items-center gap-4">
            <Video className="text-red-400" size={36} />
            Live AI Camera Feed
          </h1>
          <p className="text-slate-400 mt-2 flex items-center font-medium">
            <Shield size={18} className="mr-2 text-red-500" />
            <span>YOLOv8 Automated Garbage Detection System</span>
            {user?.orgCode && (
              <span className="ml-4 px-3 py-1 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg text-xs font-bold tracking-widest shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                ORG: {user.orgCode}
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        <div className="lg:col-span-2 glass-panel p-5 rounded-3xl border border-slate-700/50 relative overflow-hidden flex flex-col h-full min-h-[500px]">
          <div className="flex justify-between items-center mb-4 px-2">
            <h2 className="text-xl font-bold flex items-center text-slate-100">
              <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse mr-3 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
              Camera 01 - Main Campus
            </h2>
            <span className="px-3 py-1 bg-slate-800/50 rounded-lg text-xs font-mono text-slate-400 border border-slate-700/50">
              {isActive ? 'Stream: 30 FPS' : 'Stream: OFFLINE'}
            </span>
          </div>
          
          <div className="flex-1 bg-slate-900/80 rounded-2xl border border-slate-700/50 overflow-hidden relative flex items-center justify-center">
             {isActive ? (
               <img 
                 src={cameraUrl} 
                 alt="Live YOLO Detection Stream" 
                 className="w-full h-full object-cover"
                 onError={(e) => {
                   e.target.style.display = 'none';
                   e.target.nextSibling.style.display = 'flex';
                 }}
               />
             ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 bg-slate-900/50 backdrop-blur-md">
                  <PowerOff size={56} className="mb-4 text-slate-600 drop-shadow-md" />
                  <p className="font-bold text-lg">Camera Detection Paused</p>
                  <p className="text-sm mt-2 text-slate-600">Click Resume to reconnect feed.</p>
                </div>
             )}
             <div className="hidden absolute inset-0 flex-col items-center justify-center text-slate-500 bg-slate-900/50 backdrop-blur-sm">
                <Video size={48} className="mb-4 opacity-50" />
                <p className="font-medium">Camera Feed Offline</p>
                <p className="text-xs mt-2 text-slate-600">Ensure the python server is running on port 8001</p>
             </div>
          </div>
        </div>

        <div className="space-y-6 flex flex-col">
          <div className="glass-panel p-6 rounded-3xl border-l-[6px] border-l-red-500 hover:shadow-[0_0_30px_rgba(239,68,68,0.15)] transition-all">
            <h3 className="text-lg font-bold mb-3 flex items-center text-slate-200">
              <AlertTriangle className="text-red-500 mr-2" size={20} />
              Auto-Registration
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              When the YOLO AI detects <span className="text-red-400 font-bold">garbage</span> in the frame with high confidence, an issue is automatically registered in the system under your Organization ID.
            </p>
            
            <div className="flex gap-3 mt-2">
              <button 
                onClick={toggleCamera}
                className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 border shadow-lg ${
                  isActive 
                    ? 'bg-slate-800/50 text-slate-300 border-slate-600 hover:bg-slate-700' 
                    : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/30 shadow-emerald-500/10'
                }`}
              >
                {isActive ? <PowerOff size={18} /> : <Power size={18} />}
                {isActive ? 'Stop Detection' : 'Resume Detection'}
              </button>
            </div>
            
            <div className={`mt-4 p-3 rounded-xl border ${isActive ? 'bg-red-500/10 border-red-500/20' : 'bg-slate-800/50 border-slate-700/50'}`}>
              <div className="flex justify-between text-xs font-bold tracking-wider mb-1">
                <span className={isActive ? 'text-red-300' : 'text-slate-400'}>SYSTEM STATUS</span>
                <span className={isActive ? 'text-emerald-400' : 'text-slate-500'}>{isActive ? 'ACTIVE' : 'PAUSED'}</span>
              </div>
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-3xl flex-1 border border-slate-700/50">
            <h3 className="text-lg font-bold mb-4 text-slate-200">Live Detection Logs</h3>
            <div className="space-y-3 h-48 overflow-y-auto pr-2 custom-scrollbar">
              {logs.length > 0 ? logs.map(log => (
                <div key={log._id} className="p-3 bg-red-500/10 rounded-xl border border-red-500/20 shadow-sm transition-all hover:bg-red-500/20">
                  <div className="flex justify-between items-center mb-1">
                     <span className="text-xs text-red-400 font-mono">
                       {new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                     </span>
                     <span className="text-[10px] px-2 py-0.5 bg-red-500/20 text-red-400 rounded-md font-bold text-center border border-red-500/20">Detected</span>
                  </div>
                  <p className="text-sm text-slate-200 font-bold mt-1">Found: {log.category}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{log.description?.substring(0,40)}</p>
                </div>
              )) : (
                <div className="h-full flex flex-col justify-center items-center text-center">
                  <AlertTriangle className="text-slate-600 mb-2" size={32} />
                  <p className="text-sm text-slate-500">No detections recently.</p>
                  <p className="text-xs text-slate-600">Waiting for live events...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
