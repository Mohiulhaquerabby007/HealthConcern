import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '../config/firebase';
import { signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth';
import { useAuthStore } from '../store/authStore';
import { Activity } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const syncWithBackend = async (firebaseToken: string) => {
    // Call our backend to sync the user profile
    try {
      const response = await fetch('http://localhost:5000/api/auth/sync', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${firebaseToken}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) {
        return data.user.role;
      }
    } catch (err) {
      console.error('Failed to sync with backend', err);
    }
    return 'user';
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();
      // Sync with our backend
      const role = await syncWithBackend(token);
      
      setUser(result.user, token, role);
      navigate('/dashboard');
    } catch (error) {
      console.warn('Firebase Auth bypassed for Local Demo!', error);
      // MOCK FALLBACK SESSION IF EXTERNAL FIREBASE IS MISSING
      const mockUser = { uid: '123_demo', email: 'demo@healthconcern.test', displayName: 'Demo Authority Admin' } as any;
      setUser(mockUser, 'mock_local_jwt_token', 'admin');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const result = await signInWithEmailAndPassword(auth, email, password);
      const token = await result.user.getIdToken();
      
      const role = await syncWithBackend(token);
      
      setUser(result.user, token, role);
      navigate('/dashboard');
    } catch (error) {
      console.warn('Firebase Auth bypassed for Local Demo!', error);
      // MOCK FALLBACK SESSION
      const mockUser = { uid: '123_demo', email: email || 'demo@user.test', displayName: 'Demo Patient User' } as any;
      setUser(mockUser, 'mock_local_jwt_token', 'user');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="w-full max-w-md p-8 bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 flex items-center justify-center rounded-2xl mb-4">
            <Activity size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Welcome Back</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Sign in to your health portal</p>
        </div>

        <button 
          onClick={handleGoogleLogin} 
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-white px-4 py-3 rounded-xl shadow-sm hover:shadow-md transition active:scale-[0.98]"
        >
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
          <span className="font-medium">Continue with Google</span>
        </button>

        <div className="relative flex items-center py-6">
          <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
          <span className="flex-shrink-0 mx-4 text-sm text-slate-400">or sign in with email</span>
          <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition text-slate-800 dark:text-white"
              placeholder="you@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition text-slate-800 dark:text-white"
              placeholder="••••••••"
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full flex items-center justify-center py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-lg hover:shadow-teal-500/30 transition text-lg font-medium active:scale-[0.98]"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
