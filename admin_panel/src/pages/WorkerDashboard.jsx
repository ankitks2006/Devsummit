import { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle, Clock, Search, Upload } from 'lucide-react';
import { io } from 'socket.io-client';

export default function WorkerDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchComplaints();
    const socket = io('http://localhost:5000');
    socket.on('complaintAssigned', () => fetchComplaints());
    return () => socket.disconnect();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/complaints/worker-complaints', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status, file) => {
    try {
      const formData = new FormData();
      formData.append('status', status);
      if (file && status === 'Resolved') {
        formData.append('proofImage', file);
      }
      await axios.put(`http://localhost:5000/api/complaints/${id}/status`, formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      fetchComplaints();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating status');
    }
  };

  if (loading) return <div className="text-center text-slate-400 mt-10">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Assigned Tasks</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {complaints.map(c => (
          <div key={c._id} className="card flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${c.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                  {c.status}
                </span>
                <span className="text-sm font-medium text-slate-400">{c.category}</span>
              </div>
              <p className="text-slate-300 font-medium mb-2">{c.description}</p>
              <div className="text-xs text-slate-500 flex flex-col gap-1 mb-4">
                <span>📍 Lat: {c.location?.lat}, Lng: {c.location?.lng}</span>
                <span>📅 {new Date(c.createdAt).toLocaleDateString()}</span>
              </div>
              {c.image && (
                <div className="mb-4 h-32 w-full rounded-lg overflow-hidden border border-slate-700">
                  <img src={`http://localhost:5000${c.image}`} alt="Issue" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
            
            <div className="pt-4 border-t border-slate-800">
              {c.status === 'Assigned' && (
                <button 
                  onClick={() => handleUpdateStatus(c._id, 'In Progress')}
                  className="w-full btn-primary text-sm py-2"
                >
                  Mark In Progress
                </button>
              )}
              {c.status === 'In Progress' && (
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-slate-400">Upload Proof to Resolve</label>
                  <input type="file" id={`proof-${c._id}`} className="text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-emerald-500/10 file:text-emerald-400 hover:file:bg-emerald-500/20" />
                  <button 
                    onClick={() => {
                      const fileInput = document.getElementById(`proof-${c._id}`);
                      if (!fileInput.files[0]) return alert('Proof required');
                      handleUpdateStatus(c._id, 'Resolved', fileInput.files[0]);
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-lg shadow-lg shadow-emerald-500/30 transition-colors"
                  >
                    Resolve Issue
                  </button>
                </div>
              )}
              {c.status === 'Resolved' && (
                <div className="flex items-center justify-center gap-2 text-emerald-400 font-medium p-2 bg-emerald-500/10 rounded-lg">
                  <CheckCircle size={18} /> Resolving complete
                </div>
              )}
            </div>
          </div>
        ))}
        {complaints.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-500 bg-slate-900/50 rounded-xl border border-slate-800">
             No tasks assigned to you right now. ☕
          </div>
        )}
      </div>
    </div>
  );
}
