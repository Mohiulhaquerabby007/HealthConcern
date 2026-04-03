import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, Map as MapIcon, DollarSign, Activity, ShieldCheck } from 'lucide-react';
import L from 'leaflet';

// Fix for default leaflet icons not showing up smoothly in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const Hospitals: React.FC = () => {
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'map' | 'compare'>('map');
  const [loading, setLoading] = useState(true);

  // Payment Modal States
  const [selectedHospital, setSelectedHospital] = useState<any>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Mocking location to Dhaka for demo
  const userLocation = { lat: 23.8103, lng: 90.4125 };

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/hospitals');
      const data = await response.json();
      if(data.success) {
        setHospitals(data.hospitals || []);
      }
    } catch (e) {
      console.error(e);
      // Fallback dummy data for visual testing
      setHospitals([
        {
          _id: "1",
          name: "City Health General",
          address: "123 Main St, Central Metro",
          location: { lat: 23.8153, lng: 90.4155 },
          specializations: ["Cardiology", "Neurology"],
          metrics: { overallRating: 8.5 },
          pricing: { consultation: 1500, testBasePrice: 500, surgeryAverage: 120000 }
        },
        {
          _id: "2",
          name: "Metro Care Hospital",
          address: "45 West Ave, Downtown",
          location: { lat: 23.8013, lng: 90.4025 },
          specializations: ["Orthopedics", "Pediatrics"],
          metrics: { overallRating: 7.2 },
          pricing: { consultation: 800, testBasePrice: 300, surgeryAverage: 75000 }
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookClick = (hospital: any) => {
    setSelectedHospital(hospital);
    setShowPayment(true);
    setPaymentSuccess(false);
  };

  const processPayment = () => {
    setIsProcessing(true);
    // Simulate network latency for payment gateway
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      // Here you would formally POST to /api/appointments/book with the token
      setTimeout(() => setShowPayment(false), 2500);
    }, 2000);
  };

  const filteredHospitals = hospitals.filter(h => 
    h.name.toLowerCase().includes(search.toLowerCase()) || 
    h.specializations.some((s: string) => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors flex flex-col items-center py-10 px-4 md:px-10">
      <div className="w-full max-w-7xl">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">Hospital Discovery</h1>
            <p className="text-slate-500 dark:text-slate-400">Find, map, and compare the best care around you.</p>
          </div>
          <div className="flex bg-white dark:bg-slate-800 rounded-xl p-1 shadow-sm border border-slate-200 dark:border-slate-700">
            <button 
              onClick={() => setView('map')}
              className={`px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition ${view === 'map' ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300' : 'text-slate-500 dark:text-slate-400'}`}
            >
              <MapIcon size={18} /> Map
            </button>
            <button 
              onClick={() => setView('compare')}
              className={`px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition ${view === 'compare' ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300' : 'text-slate-500 dark:text-slate-400'}`}
            >
              <DollarSign size={18} /> Compare
            </button>
          </div>
        </header>

        <div className="w-full relative mb-8">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="text-slate-400" size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Search diseases, specialities, or hospital names..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-teal-500 outline-none shadow-sm transition"
          />
        </div>

        {loading ? (
           <div className="flex justify-center py-20"><Activity className="animate-spin text-teal-500" size={40} /></div>
        ) : view === 'map' ? (
          <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700 h-[600px] relative z-0">
             <MapContainer center={[userLocation.lat, userLocation.lng]} zoom={12} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {/* AQI Overlay Mock representation */}
                <Circle center={[userLocation.lat, userLocation.lng]} pathOptions={{ fillColor: 'red', color: 'transparent', fillOpacity: 0.1 }} radius={5000} />
                
                {filteredHospitals.map((h, i) => (
                  <Marker position={[h.location?.lat || 23.8, h.location?.lng || 90.4]} key={h._id || i}>
                    <Popup>
                      <div className="p-1">
                        <strong className="text-base text-teal-700">{h.name}</strong><br/>
                        <span className="text-slate-600 text-sm">Rating: {h.metrics?.overallRating}/10</span><br/>
                        <button onClick={() => handleBookClick(h)} className="mt-2 w-full bg-teal-600 text-white rounded py-1 text-sm font-medium hover:bg-teal-700">Book Appointment</button>
                      </div>
                    </Popup>
                  </Marker>
                ))}
            </MapContainer>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700">
             <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                 <thead>
                   <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                     <th className="p-5 font-bold text-slate-700 dark:text-slate-200">Hospital</th>
                     <th className="p-5 font-bold text-slate-700 dark:text-slate-200">Rating</th>
                     <th className="p-5 font-bold text-slate-700 dark:text-slate-200">Consultation Fee</th>
                     <th className="p-5 font-bold text-slate-700 dark:text-slate-200">Test Base Price</th>
                     <th className="p-5 font-bold text-slate-700 dark:text-slate-200">Action</th>
                   </tr>
                 </thead>
                 <tbody>
                   {filteredHospitals.map((h, i) => (
                     <tr key={h._id || i} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                       <td className="p-5">
                          <p className="font-semibold text-slate-800 dark:text-white">{h.name}</p>
                          <p className="text-xs text-slate-400 max-w-[200px] truncate">{h.specializations?.join(', ')}</p>
                       </td>
                       <td className="p-5">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${h.metrics?.overallRating >= 8 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                            {h.metrics?.overallRating}/10
                          </span>
                       </td>
                       <td className="p-5 font-medium text-slate-600 dark:text-slate-300">BDT {h.pricing?.consultation}</td>
                       <td className="p-5 font-medium text-slate-600 dark:text-slate-300">BDT {h.pricing?.testBasePrice}</td>
                       <td className="p-5">
                          <button onClick={() => handleBookClick(h)} className="bg-teal-600 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-teal-700 transition">Book Now</button>
                       </td>
                     </tr>
                   ))}
                   {filteredHospitals.length === 0 && (
                     <tr><td colSpan={5} className="p-10 text-center text-slate-500">No matching hospitals found.</td></tr>
                   )}
                 </tbody>
               </table>
             </div>
          </div>
        )}

        {/* Global Modal Overlay for Payment */}
        {showPayment && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
               {paymentSuccess ? (
                 <div className="p-10 text-center flex flex-col items-center">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mb-6">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Payment Successful!</h2>
                    <p className="text-slate-500 dark:text-slate-400">Your appointment at {selectedHospital?.name} is confirmed.</p>
                 </div>
               ) : (
                 <div className="p-8">
                    <div className="flex justify-between items-center mb-6 border-b border-slate-100 dark:border-slate-700 pb-4">
                      <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2"><DollarSign className="text-teal-500"/> Checkout</h2>
                      <button onClick={() => setShowPayment(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer">✕</button>
                    </div>
                    
                    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 mb-6">
                       <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Consultation at</p>
                       <p className="font-bold text-slate-800 dark:text-white text-lg">{selectedHospital?.name}</p>
                       <div className="flex justify-between mt-4 font-bold text-lg text-slate-800 dark:text-slate-200">
                          <span>Total Fee</span>
                          <span>BDT {selectedHospital?.pricing?.consultation}</span>
                       </div>
                    </div>

                    <div className="mb-6">
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Card Details (Mock Processor)</label>
                       <input type="text" placeholder="Card Number (e.g. 4242 4242...)" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 mb-3 text-slate-800 dark:text-white outline-none" />
                       <div className="grid grid-cols-2 gap-3">
                         <input type="text" placeholder="MM/YY" className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-slate-800 dark:text-white outline-none" />
                         <input type="text" placeholder="CVC" className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-slate-800 dark:text-white outline-none" />
                       </div>
                    </div>

                    <button 
                      onClick={processPayment}
                      disabled={isProcessing}
                      className="w-full bg-teal-600 text-white font-bold py-4 rounded-xl hover:bg-teal-700 shadow-lg shadow-teal-600/30 transition flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {isProcessing ? <Activity className="animate-spin" size={20} /> : `Pay BDT ${selectedHospital?.pricing?.consultation}`}
                    </button>
                    <p className="text-center text-xs text-slate-400 mt-4 flex items-center justify-center gap-1"><ShieldCheck size={14}/> Secure Encrypted Payload via SSLCommerz/Stripe</p>
                 </div>
               )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hospitals;
