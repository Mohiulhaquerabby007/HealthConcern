import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { LogOut, UploadCloud, FileText, Activity } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, token, logout } = useAuthStore();
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<any>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const [symptoms, setSymptoms] = useState('');
  const [diagnosing, setDiagnosing] = useState(false);
  const [diagnosisResult, setDiagnosisResult] = useState<any>(null);

  const handleDiagnosis = async () => {
    if (!symptoms.trim()) return;
    setDiagnosing(true);
    setDiagnosisResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/ai/diagnose', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ symptoms })
      });
      const data = await response.json();
      if (data.success) {
        setDiagnosisResult(data.diagnosis);
      } else {
        alert(data.message || 'Error running diagnosis');
      }
    } catch (error) {
      console.error('Diagnosis failed', error);
      alert('Network or Server Error');
    } finally {
      setDiagnosing(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('prescriptionImage', file);

    setUploading(true);
    setUploadResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/prescriptions/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setUploadResult(data.prescription);
      } else {
        alert(data.message || 'Error uploading prescription');
      }
    } catch (error) {
      console.error('Upload failed', error);
      alert('Network or Server Error');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors">
      <header className="px-6 py-4 flex items-center justify-between bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
          <Activity size={28} />
          <h1 className="text-xl font-bold tracking-tight">User Portal</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-sm font-medium text-slate-600 dark:text-slate-300">
            {user?.email}
          </span>
          <button 
            onClick={logout}
            className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-slate-400 transition"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Welcome, {user?.displayName || 'User'}</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Manage your health records and find the best care.</p>
        </div>

        {uploadResult && (
          <div className="mb-8 p-6 bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800 rounded-2xl">
             <h3 className="text-lg font-bold text-teal-800 dark:text-teal-300 mb-4">Successfully Parsed Prescription</h3>
             <p className="text-sm dark:text-slate-300 mb-2"><strong>Doctor:</strong> {uploadResult.doctorName}</p>
             <div className="mt-4">
                <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">Medicines Detected:</h4>
                <ul className="list-disc pl-5">
                   {uploadResult.medicines?.map((med: any, idx: number) => (
                      <li key={idx} className="text-sm text-slate-600 dark:text-slate-400">{med.name} - {med.dosage}</li>
                   ))}
                </ul>
             </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Upload Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 rounded-xl flex items-center justify-center mb-4">
              <UploadCloud size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Upload Prescription</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">Upload a photo of your prescription to let our AI extract medicines and dosages automatically.</p>
            <input 
              type="file" 
              accept="image/*,application/pdf" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
            />
            <button 
              onClick={handleUploadClick}
              disabled={uploading}
              className="w-full py-2.5 flex items-center justify-center bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 rounded-lg font-medium hover:bg-teal-100 dark:hover:bg-teal-900/40 transition">
              {uploading ? <Activity className="animate-spin" size={20} /> : 'Select File'}
            </button>
          </div>

          {/* Predict Disease Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center mb-4">
              <Activity size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Check Symptoms</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">Describe how you're feeling to get AI insights.</p>
            
            <textarea 
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="e.g. I have had a severe headache and slight fever since morning..."
              className="w-full p-3 mb-3 border border-slate-200 dark:border-slate-700 rounded-lg text-sm bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-purple-500 outline-none text-slate-700 dark:text-slate-300 resize-none h-24"
            />
            
            <button 
              onClick={handleDiagnosis}
              disabled={diagnosing || !symptoms.trim()}
              className="w-full py-2.5 flex items-center justify-center bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 rounded-lg font-medium hover:bg-purple-100 dark:hover:bg-purple-900/40 transition disabled:opacity-50">
              {diagnosing ? <Activity className="animate-spin" size={20} /> : 'Start Diagnosis'}
            </button>
            
            {diagnosisResult && (
              <div className="mt-4 p-4 text-left border-t border-slate-100 dark:border-slate-700">
                 <p className="text-sm dark:text-slate-300 mb-1"><strong>Urgency:</strong> <span className={`capitalize ${diagnosisResult.urgencyLevel === 'high' || diagnosisResult.urgencyLevel === 'critical' ? 'text-red-500' : 'text-green-500'}`}>{diagnosisResult.urgencyLevel}</span></p>
                 <p className="text-sm dark:text-slate-300 mb-2"><strong>Likely Match:</strong> {diagnosisResult.explanation}</p>
                 <p className="text-sm font-semibold text-purple-600 dark:text-purple-400">See a {diagnosisResult.recommendedSpecialization}</p>
              </div>
            )}
          </div>

          /* Vault Card */
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-4">
              <FileText size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">My Vault</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">View your previously uploaded prescriptions, test reports, and upcoming appointments.</p>
            <button className="w-full py-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-lg font-medium hover:bg-blue-100 dark:hover:bg-blue-900/40 transition">
              Open Vault
            </button>
          </div>
        </div>

        {/* Emergency SOS Section */}
        <div className="mt-8 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/50 rounded-2xl p-6 text-center shadow-sm">
          <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Emergency Hub</h3>
          <p className="text-red-500/80 dark:text-red-400/80 text-sm mb-6 max-w-lg mx-auto">
            In case of a severe medical emergency, click the SOS button to instantly alert nearby hospitals and Urban Admin authorities with your GPS location.
          </p>
          <button 
            onClick={() => {
               if(navigator.geolocation) {
                 navigator.geolocation.getCurrentPosition(position => {
                    import('socket.io-client').then(({ io }) => {
                       const socket = io('http://localhost:5000');
                       socket.emit('emergency_sos', { 
                          userId: user?.uid, 
                          lat: position.coords.latitude, 
                          lng: position.coords.longitude 
                       });
                       alert('SOS Signal dispatched to nearby Authorities!');
                    });
                 }, () => alert('Please enable location services for SOS.'));
               } else {
                 alert('Geolocation is not supported by your browser.');
               }
            }}
            className="px-10 py-4 bg-red-600 hover:bg-red-700 text-white font-black text-xl rounded-full shadow-lg shadow-red-600/30 transition animate-pulse hover:animate-none"
          >
            S . O . S
          </button>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;
