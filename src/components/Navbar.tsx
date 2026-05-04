import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.tsx';
import { Search, PlusCircle, LogOut, User, LayoutDashboard, PackageSearch } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b-2 border-black sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-black p-1">
              <PackageSearch className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-black text-2xl tracking-tighter uppercase leading-none">FoundIt.</span>
          </Link>

          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className="text-sm font-bold uppercase tracking-widest hover:border-b-2 border-black transition-all">Explore</Link>
            {user ? (
              <>
                <Link to="/create-post" className="bg-black text-white px-6 py-2.5 text-xs font-black uppercase tracking-widest hover:bg-gray-800 transition rounded-none">
                  + Post Item
                </Link>
                <Link to="/dashboard" className="text-sm font-bold uppercase tracking-widest hover:border-b-2 border-black transition-all">Dashboard</Link>
                <button onClick={handleLogout} className="text-sm font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition text-red-600">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="bg-black text-white px-8 py-2.5 text-xs font-black uppercase tracking-widest hover:bg-gray-800 transition">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
