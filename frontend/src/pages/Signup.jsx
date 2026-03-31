import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { usersApi } from '../api';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', phone: '', password: '', role: 'member', group_id: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.password) return;
    
    try {
      setLoading(true);
      setError('');
      const response = await usersApi.signup(formData);
      
      // Save token and user info
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      navigate('/');
      window.location.reload(); 
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Check your data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col justify-center px-6 py-12 bg-surface animate-fade-in relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <h2 className="text-4xl font-headline font-black tracking-tight text-on-surface">
          Join the Mission
        </h2>
        <p className="mt-2 text-sm font-body text-on-surface-variant">
          Create your leader or member account
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-surface-container-lowest p-8 sm:p-10 rounded-[2.5rem] editorial-shadow border border-outline-variant/10">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="p-4 bg-error-container/20 border border-error/20 rounded-2xl text-error text-xs font-bold">
                {error}
              </div>
            )}
            
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Full Name</label>
              <input
                type="text" required placeholder="Shree Yuvak"
                className="w-full rounded-2xl border-none bg-surface-container-low p-4 text-sm focus:ring-2 focus:ring-primary/20 text-on-surface"
                value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Mobile</label>
              <input
                type="tel" required placeholder="98XXXXXXXX"
                className="w-full rounded-2xl border-none bg-surface-container-low p-4 text-sm focus:ring-2 focus:ring-primary/20 text-on-surface"
                value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Password</label>
              <input
                type="password" required placeholder="••••••••"
                className="w-full rounded-2xl border-none bg-surface-container-low p-4 text-sm focus:ring-2 focus:ring-primary/20 text-on-surface"
                value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <div className="space-y-1.5 pt-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Role</label>
              <div className="flex gap-2">
                {['member', 'leader'].map(role => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setFormData({...formData, role})}
                    className={`flex-1 py-3.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                       formData.role === role ? 'bg-secondary text-on-secondary shadow-lg' : 'bg-surface-container-low text-on-surface-variant'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {formData.role === 'leader' && (
              <div className="space-y-1.5 animate-slide-down">
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Assign Group</label>
                <select 
                  className="w-full rounded-2xl border-none bg-surface-container-low p-4 text-sm text-on-surface"
                  value={formData.group_id} onChange={(e) => setFormData({ ...formData, group_id: e.target.value })}
                >
                  <option value="">Select Group...</option>
                  {['GR-A', 'GR-B', 'GR-C', 'GR-D', 'GR-E'].map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full flex justify-center py-4 rounded-full bg-primary text-sm font-black text-on-primary shadow-xl shadow-primary/20 transition-all disabled:opacity-50"
            >
              {loading ? <span className="material-symbols-outlined animate-spin">sync</span> : 'Complete Registration'}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-on-surface-variant">
            Already have an account?{' '}
            <Link to="/login" className="font-black text-secondary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Signup;
