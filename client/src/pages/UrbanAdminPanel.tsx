import React from 'react';
import { Activity, MapPin } from 'lucide-react';

const UrbanAdminPanel: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">Urban Administration</h1>
          <p className="text-slate-500 dark:text-slate-400">Area-wide health index, AQI monitoring, and hospital compliance.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2"><Activity className="text-teal-500"/> Area Health Index</h3>
              <div className="text-5xl font-extrabold text-teal-600 mt-4">82/100</div>
              <p className="text-sm text-slate-500 mt-2">Overall health score based on hospital ratings and pollution metrics.</p>
           </div>
           
           <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2"><MapPin className="text-red-500"/> Current AQI Hazard Levels</h3>
              <div className="text-5xl font-extrabold text-red-500 mt-4">145</div>
              <p className="text-sm text-slate-500 mt-2">Unhealthy for sensitive groups. 3 hospitals notified to enforce strict hygiene.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default UrbanAdminPanel;
