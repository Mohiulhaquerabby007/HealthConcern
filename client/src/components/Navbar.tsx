import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Activity, MapPin, LayoutDashboard, ShieldCheck, PieChart, LogOut } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, role, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) return null;

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-teal-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <Activity className="text-teal-200" size={28} />
            <span className="font-bold text-xl tracking-tight">HealthConcern</span>
          </div>

          <div className="hidden md:flex space-x-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition flex items-center gap-1 ${isActive('/dashboard') ? 'bg-teal-800 text-white' : 'hover:bg-teal-600 hover:text-white'}`}
            >
              <LayoutDashboard size={16} /> User Vault
            </button>
            <button 
              onClick={() => navigate('/hospitals')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition flex items-center gap-1 ${isActive('/hospitals') ? 'bg-teal-800 text-white' : 'hover:bg-teal-600 hover:text-white'}`}
            >
              <MapPin size={16} /> Find Hospitals
            </button>

            {role === 'authority' && (
              <button 
                onClick={() => navigate('/authority')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition flex items-center gap-1 ${isActive('/authority') ? 'bg-teal-800 text-white' : 'hover:bg-teal-600 hover:text-white'}`}
              >
                <ShieldCheck size={16} /> Authority
              </button>
            )}

            {role === 'urbanAdmin' && (
              <button 
                onClick={() => navigate('/urban')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition flex items-center gap-1 ${isActive('/urban') ? 'bg-teal-800 text-white' : 'hover:bg-teal-600 hover:text-white'}`}
              >
                <PieChart size={16} /> Urban Admin
              </button>
            )}

            {role === 'hospitalAdmin' && (
              <button 
                onClick={() => navigate('/hospital-admin')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition flex items-center gap-1 ${isActive('/hospital-admin') ? 'bg-teal-800 text-white' : 'hover:bg-teal-600 hover:text-white'}`}
              >
                <Activity size={16} /> Hosp Admin
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-teal-100 hidden sm:block">{user.email}</span>
            <button 
              onClick={logout}
              className="p-2 rounded-full hover:bg-teal-600 transition"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
