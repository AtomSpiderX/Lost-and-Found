import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.tsx';
import { api } from '../services/api.ts';
import { User, Lock, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await api.post('/auth/register', { email, password, name });
      login(data.token, data.user);
      navigate('/');
    } catch (err: any) {
      setError('Registration failed. Email might already be taken.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex bg-white">
      <div className="hidden lg:flex w-[450px] bg-black items-center justify-center p-16 border-r-2 border-black">
         <div className="max-w-md">
            <h2 className="text-8xl font-black text-white leading-[0.8] tracking-tighter mb-10">NEW.<br />ENTITY.</h2>
            <p className="text-white opacity-40 text-sm font-bold uppercase tracking-widest leading-relaxed">System registration for the FoundIt distributed items database. Data integrity is prioritized.</p>
         </div>
      </div>

      <div className="w-full flex items-center justify-center p-8 lg:p-24">
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           className="w-full max-sm"
        >
          <div className="mb-16">
            <h1 className="text-4xl font-black tracking-tighter mb-4">Establish Profile</h1>
            <p className="text-gray-400 uppercase text-[10px] tracking-[0.3em] font-black">Secure Enrollment Portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-12">
            {error && (
              <div className="bg-red-500 text-white px-4 py-3 text-xs font-black uppercase tracking-widest leading-none">
                {error}
              </div>
            )}
            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-40">Display Name</label>
              <div className="relative border-b-2 border-black pb-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent focus:outline-none font-bold uppercase tracking-widest text-sm placeholder:text-gray-200"
                  placeholder="USERNAME"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-40">User Identity (Email)</label>
              <div className="relative border-b-2 border-black pb-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent focus:outline-none font-bold uppercase tracking-widest text-sm placeholder:text-gray-200"
                  placeholder="USER@DOMAIN.COM"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-40">Passkey (Secret)</label>
              <div className="relative border-b-2 border-black pb-2">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent focus:outline-none font-bold uppercase tracking-widest text-sm placeholder:text-gray-200"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-6 font-black uppercase tracking-[0.2em] text-xs hover:bg-gray-800 transition"
            >
              Initialize Profile
            </button>
          </form>

          <p className="mt-16 text-center text-[10px] font-black uppercase tracking-widest text-gray-400">
            Already Registered? <Link to="/login" className="text-black underline underline-offset-4 decoration-2">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};
