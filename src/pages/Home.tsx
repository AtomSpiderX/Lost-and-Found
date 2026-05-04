import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { api } from '../services/api.ts';
import { ItemCard } from '../components/ItemCard.tsx';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');

  useEffect(() => {
    fetchPosts();
  }, [type]);

  const fetchPosts = async () => {
    try {
      const query = new URLSearchParams();
      if (type) query.append('type', type);
      if (search) query.append('search', search);
      const queryString = query.toString();
      const data = await api.get(`/items${queryString ? `?${queryString}` : ''}`);
      setPosts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPosts();
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="h-[75vh] border-b-2 border-black grid lg:grid-cols-[1fr_450px]">
        <div className="flex flex-col justify-center p-8 lg:p-24 bg-white">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-8xl lg:text-[120px] font-black leading-[0.8] mb-12 tracking-tighter uppercase font-display">
              CAMPUS<br />RECOVERY.
            </h1>
            <p className="text-lg font-bold uppercase tracking-[0.2em] text-gray-400 max-w-sm leading-tight mb-14">
              The official official distributed lost & found network for our college campus.
            </p>
            <Link to="/create-post" className="inline-block bg-black text-white px-12 py-6 font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition rounded-none">
              + Post Report
            </Link>
          </motion.div>
        </div>
        <div className="hidden lg:block border-l-2 border-black bg-gray-50 p-12 flex flex-col justify-between relative overflow-hidden">
           <div className="writing-mode-vertical text-[10px] font-black uppercase tracking-[0.5em] opacity-20 absolute top-12 right-12 select-none">System Status: AIS-CAMPUS-2026</div>
           <div className="mt-auto space-y-4">
              <div className="w-full h-2 bg-black"></div>
              <div className="w-full h-2 bg-black opacity-30"></div>
              <div className="w-full h-2 bg-black opacity-10"></div>
              <div className="text-[10px] font-black uppercase tracking-widest pt-4">© 2026 CampusFound Intelligence</div>
           </div>
        </div>
      </section>

      {/* Main Content - Feed */}
      <main id="feed" className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div>
             <h2 className="text-7xl font-black leading-none uppercase tracking-tighter mb-8">Bulletin<br />Board</h2>
             <div className="flex gap-2">
                <button
                  onClick={() => setType('')}
                  className={`px-4 py-2 border-2 border-black text-[10px] font-black uppercase tracking-widest transition ${!type ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
                >
                  All Items
                </button>
                <button
                  onClick={() => setType('LOST')}
                  className={`px-4 py-2 border-2 border-black text-[10px] font-black uppercase tracking-widest transition ${type === 'LOST' ? 'bg-red-500 text-white border-red-500' : 'hover:bg-gray-100'}`}
                >
                  Lost
                </button>
                <button
                  onClick={() => setType('FOUND')}
                  className={`px-4 py-2 border-2 border-black text-[10px] font-black uppercase tracking-widest transition ${type === 'FOUND' ? 'bg-blue-500 text-white border-blue-500' : 'hover:bg-gray-100'}`}
                >
                  Found
                </button>
             </div>
          </div>

          <div className="w-full md:w-96 border-b-2 border-black pb-2 flex items-center gap-4">
            <Search className="w-5 h-5 opacity-40 text-black" />
            <input
              type="text"
              placeholder="SEARCH KEYWORDS..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchPosts()}
              className="w-full bg-transparent focus:outline-none font-black uppercase tracking-widest text-xs"
            />
          </div>
        </div>

        {loading ? (
          <div className="h-64 flex justify-center items-center">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post) => (
              <ItemCard key={post.id} post={post} />
            ))}
            {posts.length === 0 && (
              <div className="col-span-full py-32 text-center border-2 border-dashed border-black/10 rounded-3xl">
                <p className="text-xl font-medium opacity-40 uppercase tracking-widest">No listings found</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
