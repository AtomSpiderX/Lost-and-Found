import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { api } from '../services/api.ts';
import { ItemCard } from '../components/ItemCard.tsx';
import { PackageSearch, PlusCircle, Settings, User as UserIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchMyPosts();
  }, [user]);

  const fetchMyPosts = async () => {
    try {
      // Fetch items and filter by ownership
      const data = await api.get('/items');
      setPosts(data.filter((p: any) => {
        const postUserId = typeof p.userId === 'object' ? (p.userId.id || p.userId._id) : p.userId;
        return postUserId === user?.id;
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-white py-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
           <div>
              <p className="text-[10px] uppercase font-black tracking-[0.4em] opacity-30 mb-4">Operations Center</p>
              <h1 className="text-8xl font-black tracking-tighter leading-[0.8] uppercase">Hello,<br />{user.name}</h1>
           </div>
           <div className="flex gap-4">
              <Link to="/create-post" className="bg-black text-white px-10 py-5 font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition rounded-none">
                 + New Registry
              </Link>
           </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
           {[
             { label: 'Total Logs', value: posts.length },
             { label: 'Resolved', value: posts.filter(p => p.status === 'RESOLVED').length },
             { label: 'Active', value: posts.filter(p => p.status !== 'RESOLVED').length },
           ].map((stat, i) => (
             <div key={i} className="bg-white p-10 border-2 border-black">
                <p className="text-[10px] uppercase font-black tracking-[0.3em] opacity-40 mb-3">{stat.label}</p>
                <p className="text-7xl font-black tracking-tighter leading-none">{stat.value.toString().padStart(2, '0')}</p>
             </div>
           ))}
        </div>

        {/* Listings Section */}
        <div className="border-t-2 border-black pt-16">
          <div className="flex items-center justify-between mb-16">
             <h2 className="text-5xl font-black uppercase tracking-tight">Active Identity Logs</h2>
             <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Filtered: User-ID {user.id}</span>
          </div>

          {loading ? (
             <div className="flex justify-center py-20">
               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {posts.map((post) => (
                <div key={post.id} className="relative group">
                   <ItemCard post={post} />
                </div>
              ))}
              {posts.length === 0 && (
                <div className="col-span-full py-40 text-center border-2 border-black/10 border-dashed">
                  <PackageSearch className="w-16 h-16 mx-auto mb-8 opacity-10" />
                  <p className="text-xl font-black opacity-40 uppercase tracking-widest">No Active Databases Found</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
