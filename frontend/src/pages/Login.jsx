import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { usersApi } from '../api';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.phone || !formData.password) return;
    
    try {
      setLoading(true);
      setError('');
      const response = await usersApi.login(formData);
      
      // Save token and user info
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      navigate('/');
      window.location.reload(); // Force reload to update context/sidebar
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Check your phone or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col justify-center px-6 py-12 bg-surface animate-fade-in relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-primary-container/20 rounded-[2rem] shadow-sm transform -rotate-6">
            <span className="material-symbols-outlined text-4xl text-primary font-black">volunteer_activism</span>
          </div>
        </div>
        <h2 className="text-center text-4xl font-headline font-black tracking-tight text-on-surface">
          Sign In
        </h2>
        <p className="mt-2 text-center text-sm font-body text-on-surface-variant">
          Access your yuvak management portal
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-surface-container-lowest p-8 sm:p-10 rounded-[2.5rem] editorial-shadow border border-outline-variant/10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-4 bg-error-container/20 border border-error/20 rounded-2xl text-error text-xs font-bold animate-shake">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">
                Mobile Number
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">phone_iphone</span>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  className="block w-full rounded-2xl border-none bg-surface-container-low p-4 pl-12 text-sm focus:ring-2 focus:ring-primary/20 transition-all text-on-surface placeholder:text-on-surface-variant/40"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                  Password
                </label>
                <div className="text-xs">
                  <a href="#" className="font-bold text-primary hover:underline">Forgot?</a>
                </div>
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">lock</span>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="block w-full rounded-2xl border-none bg-surface-container-low p-4 pl-12 text-sm focus:ring-2 focus:ring-primary/20 transition-all text-on-surface placeholder:text-on-surface-variant/40"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-4 px-4 rounded-full bg-primary text-sm font-black text-on-primary shadow-xl shadow-primary/20 hover:shadow-primary/30 active:scale-95 transition-all disabled:opacity-50"
            >
              {loading ? <span className="material-symbols-outlined animate-spin">sync</span> : 'Enter Portal'}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-on-surface-variant">
            Not registered?{' '}
            <Link to="/signup" className="font-black text-secondary hover:underline tracking-tight">
              Create an account
            </Link>
          </p>
        </div>
        
        <div className="mt-8 text-center">
           <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-[0.2em]">Satsang Seva v2.0</p>
        </div>
      </div>
    </main>
  );
};

export default Login;
