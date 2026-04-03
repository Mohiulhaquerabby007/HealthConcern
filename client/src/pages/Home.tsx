import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ShieldClass, MapPin } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors">
      <header className="px-6 py-4 flex items-center justify-between bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
          <Activity size={32} />
          <h1 className="text-2xl font-bold tracking-tight">HealthConcern</h1>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/login')}
            className="px-5 py-2 rounded-full font-medium bg-teal-600 hover:bg-teal-700 text-white transition transform active:scale-95"
          >
            Sign In
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold text-slate-800 dark:text-white mb-6 leading-tight max-w-4xl">
          AI-Powered Healthcare <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-green-500">Discovery & Transparency</span>
        </h2>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mb-10">
          Upload your prescription, check your symptoms with advanced AI, and find the best hospitals with verified reviews and transparent pricing.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button onClick={() => navigate('/login')} className="flex items-center gap-2 px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-lg hover:shadow-teal-500/30 transition text-lg font-medium">
            <ShieldClass size={20} />
            User Portal
          </button>
          <button className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-teal-700 dark:text-teal-400 border border-slate-200 dark:border-slate-700 rounded-xl shadow transition text-lg font-medium">
            <MapPin size={20} />
            Explore Hospitals
          </button>
        </div>
      </main>
    </div>
  );
};

export default Home;
