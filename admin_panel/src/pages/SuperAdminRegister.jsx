import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Shield, Lock, Mail, User } from 'lucide-react';

export default function SuperAdminRegister() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [systemType, setSystemType] = useState('GOV');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [alreadyExists, setAlreadyExists] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checkSuperAdmin();
  }, []);

  const checkSuperAdmin = async () => {
    try {
      const res = await axios.get('/api/admin/check-super-admin');
      if (res.data.exists) {
        setAlreadyExists(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }
    if (password.length < 6) {
      return setError('Password must be at least 6 characters');
    }

    setLoading(true);
    setError('');
    
    try {
      await axios.post('/api/auth/super-admin/register', {
        name,
        email,
        password,
        systemType
      });
      alert('Super Admin registered! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  if (alreadyExists) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-darker px-4 relative overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-red-600/20 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-orange-600/20 rounded-full blur-[150px] pointer-events-none"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md glass-panel relative overflow-hidden p-8 z-10 rounded-3xl border border-slate-600/30"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-400">
              Access Denied
            </h2>
            <p className="text-slate-400 mt-2">Super Admin already exists</p>
          </div>
          <p className="text-slate-400 text-center mb-6">
            A Super Admin has already been registered in this system. Please contact the existing Super Admin for access.
          </p>
          <button 
            onClick={() => navigate('/login')} 
            className="w-full font-semibold py-2 px-4 rounded-lg transition-colors bg-primary hover:bg-blue-700 text-white"
          >
            Go to Login
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-darker px-4 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-pink-600/20 rounded-full blur-[150px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md glass-panel relative overflow-hidden p-8 z-10 rounded-3xl border border-slate-600/30 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
        <div className="text-center mb-8 relative z-10">
          <Shield className="mx-auto text-purple-400 mb-4 drop-shadow-[0_0_15px_rgba(192,132,252,0.5)]" size={56} />
          <h2 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 tracking-tight">
            Super Admin Setup
          </h2>
          <p className="text-slate-400 mt-2 font-medium">Create the first Super Administrator</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5 relative z-10">
          {error && <div className="p-3 bg-red-900/30 border border-red-500/50 text-red-200 rounded-lg text-sm">{error}</div>}
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={18} className="text-slate-500" />
              </div>
              <input
                type="text"
                className="input-field pl-10"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail size={18} className="text-slate-500" />
              </div>
              <input
                type="email"
                className="input-field pl-10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">System Type</label>
            <select
              className="input-field"
              value={systemType}
              onChange={(e) => setSystemType(e.target.value)}
            >
              <option value="GOV">Government</option>
              <option value="ORG">Organization</option>
              <option value="UNI">University</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock size={18} className="text-slate-500" />
              </div>
              <input
                type="password"
                className="input-field pl-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Confirm Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock size={18} className="text-slate-500" />
              </div>
              <input
                type="password"
                className="input-field pl-10"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full font-bold py-3.5 px-4 rounded-xl transition-all duration-300 shadow-xl mt-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 hover:shadow-pink-500/25 text-white active:scale-[0.98] border border-pink-400/20"
          >
            {loading ? 'Creating...' : 'Create Super Admin'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}