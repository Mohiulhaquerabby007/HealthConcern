import React from 'react';
import { Users, Calendar, Activity } from 'lucide-react';

const HospitalAdminPanel: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">Hospital Administration</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage doctors, view reviews, and handle appointments for your location.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2"><Users className="text-blue-500"/> Doctors</h3>
              <div className="text-4xl font-extrabold text-slate-700 dark:text-slate-200 mt-4">24</div>
              <p className="text-sm text-slate-500 mt-2">Active doctors on roster.</p>
              <button className="mt-4 w-full bg-blue-50 text-blue-600 font-medium py-2 rounded-lg hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-800/50">Manage Roster</button>
           </div>
           
           <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2"><Calendar className="text-teal-500"/> Appointments</h3>
              <div className="text-4xl font-extrabold text-slate-700 dark:text-slate-200 mt-4">12</div>
              <p className="text-sm text-slate-500 mt-2">Pending requests today.</p>
              <button className="mt-4 w-full bg-teal-50 text-teal-600 font-medium py-2 rounded-lg hover:bg-teal-100 dark:bg-teal-900/30 dark:text-teal-400 dark:hover:bg-teal-800/50">View Schedule</button>
           </div>

           <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2"><Activity className="text-purple-500"/> Analytics</h3>
              <div className="text-4xl font-extrabold text-slate-700 dark:text-slate-200 mt-4">8.5/10</div>
              <p className="text-sm text-slate-500 mt-2">Overall Patient Rating.</p>
              <button className="mt-4 w-full bg-purple-50 text-purple-600 font-medium py-2 rounded-lg hover:bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400 dark:hover:bg-purple-800/50">Review Feedback</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalAdminPanel;
