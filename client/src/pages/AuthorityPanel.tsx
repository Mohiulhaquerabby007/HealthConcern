import React, { useState } from 'react';
import { ShieldAlert, CheckCircle } from 'lucide-react';

const AuthorityPanel: React.FC = () => {
  const [reviews] = useState([
    { id: 1, hospital: 'City Health General', rating: 3, flag: 'Low Hygiene', status: 'Pending Verification' },
    { id: 2, hospital: 'Metro Care', rating: 9, flag: 'Normal', status: 'Verified' }
  ]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">Authority Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">Verify reviews, manage doctor licenses, and issue advisories.</p>
        </header>

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
           <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><ShieldAlert className="text-orange-500"/> Flagged Reviews for Verification</h2>
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="border-b border-slate-200 dark:border-slate-700">
                   <th className="py-3 px-4 font-semibold dark:text-slate-200">Hospital</th>
                   <th className="py-3 px-4 font-semibold dark:text-slate-200">Rating</th>
                   <th className="py-3 px-4 font-semibold dark:text-slate-200">Flag Reason</th>
                   <th className="py-3 px-4 font-semibold dark:text-slate-200">Status</th>
                   <th className="py-3 px-4 font-semibold dark:text-slate-200">Action</th>
                 </tr>
               </thead>
               <tbody>
                 {reviews.map(r => (
                   <tr key={r.id} className="border-b border-slate-100 dark:border-slate-800">
                     <td className="py-3 px-4 dark:text-slate-300">{r.hospital}</td>
                     <td className="py-3 px-4 dark:text-slate-300">{r.rating}/10</td>
                     <td className="py-3 px-4 text-orange-600 dark:text-orange-400">{r.flag}</td>
                     <td className="py-3 px-4 dark:text-slate-300">{r.status}</td>
                     <td className="py-3 px-4">
                       <button className="text-teal-600 font-medium text-sm flex items-center gap-1 hover:text-teal-800"><CheckCircle size={16}/> Verify Evidence</button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorityPanel;
