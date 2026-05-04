import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { MapPin, Calendar, User, Clock, ArrowLeft, MessageCircle, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { AIMatchButton } from '../components/AIMatchButton.tsx';

export const ItemDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await api.get(`/items/${id}`);
        setPost(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleResolve = async () => {
    if (!token) return;
    try {
      await api.patch(`/items/${id}/status`, { status: post.status === 'CLAIMED' ? 'RESOLVED' : 'RESOLVED' }, token);
      setPost({ ...post, status: 'RESOLVED' });
    } catch (err) {
      console.error(err);
    }
  };

  const handleClaim = async () => {
    if (!token) return;
    try {
      // Simulate/Trigger a claim status
      await api.patch(`/items/${id}/status`, { status: 'CLAIMED' }, token);
      setPost({ ...post, status: 'CLAIMED' });
      alert('Claim submitted! The reporter will be notified to confirm the handover.');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
     <div className="min-h-screen flex items-center justify-center bg-white">
       <div className="flex flex-col items-center gap-4">
         <div className="animate-spin rounded-full h-12 w-12 border-4 border-black border-t-transparent"></div>
         <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Accessing Database...</p>
       </div>
     </div>
  );

  if (!post) return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-black mb-4">404: IDENTITY NOT FOUND</h1>
        <p className="text-sm opacity-40 uppercase tracking-widest mb-8">The requested record does not exist in the distributed registry.</p>
        <button onClick={() => navigate('/')} className="bg-black text-white px-8 py-4 font-black uppercase tracking-widest text-xs">Return to Terminal</button>
      </div>
    </div>
  );

  const postUserId = typeof post.userId === 'object' ? (post.userId.id || post.userId._id) : post.userId;
  const isOwner = user?.id === postUserId;
  const isLost = post.type === 'LOST';
  const isResolved = post.status === 'RESOLVED';
  const isClaimed = post.status === 'CLAIMED';

  return (
    <div className="min-h-screen bg-white py-24">
      <div className="max-w-7xl mx-auto px-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 mb-16 uppercase text-[10px] font-black tracking-widest opacity-40 hover:opacity-100 transition group">
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" /> Return to Registry
        </button>

        <div className="grid lg:grid-cols-[1fr_500px] gap-20 items-start">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border-2 border-black sticky top-24 overflow-hidden bg-gray-50"
          >
            {post.image ? (
              <img src={post.image} alt={post.title} className="w-full aspect-square object-cover grayscale transition duration-700 hover:grayscale-0" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-full aspect-square flex items-center justify-center">
                <span className="text-xl font-black opacity-10 uppercase tracking-[0.5em]">No Visual Specimen</span>
              </div>
            )}
            
            {isResolved && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                <div className="border-4 border-white px-8 py-4 rotate-[-15deg]">
                  <span className="text-4xl font-black text-white tracking-[0.2em] uppercase">RESOLVED</span>
                </div>
              </div>
            )}
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-4 mb-10">
              <div className={`px-4 py-1 text-[10px] font-black uppercase tracking-widest text-white ${isLost ? 'bg-red-500' : 'bg-blue-500'}`}>
                Type: {post.type}
              </div>
              <div className={`px-4 py-1 text-[10px] font-black uppercase tracking-widest border-2 border-black ${isResolved ? 'bg-green-600 text-white border-green-600' : 'bg-white'}`}>
                Status: {post.status}
              </div>
            </div>

            <h1 className="text-8xl font-black tracking-tighter mb-8 leading-[0.8] uppercase font-display">{post.title}</h1>
            <p className="text-lg font-bold text-gray-500 leading-tight mb-16 uppercase tracking-tight max-w-md">{post.description}</p>

            <div className="grid grid-cols-2 gap-12 mb-16 border-t-2 border-black pt-12">
               <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Location Node:</p>
                  <div className="flex items-center gap-2 font-black uppercase tracking-tighter text-xl">
                    <MapPin className="w-5 h-5 opacity-40" />
                    {post.location}
                  </div>
               </div>
               <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Classification:</p>
                  <div className="flex items-center gap-2 font-black uppercase tracking-tighter text-xl">
                    {post.category}
                  </div>
               </div>
               <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Registry Date:</p>
                  <div className="flex items-center gap-2 font-black uppercase tracking-tighter text-xl">
                    <Calendar className="w-5 h-5 opacity-40" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
               </div>
               <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Reported By:</p>
                  <div className="flex items-center gap-2 font-black uppercase tracking-tighter text-xl">
                    <User className="w-5 h-5 opacity-40" />
                    {post.User?.name || 'Anonymous'}
                  </div>
               </div>
            </div>

            {!isResolved && (
              <div className="flex flex-col gap-4">
                {isOwner ? (
                  <>
                    <button
                      onClick={handleResolve}
                      className="w-full bg-black text-white py-6 font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition flex items-center justify-center gap-3 group"
                    >
                      <CheckCircle className="w-5 h-5 group-hover:scale-110 transition" />
                      {isClaimed ? 'Confirm Handover & Resolve' : 'Mark as Successfully Resolved'}
                    </button>
                    {!isClaimed && (
                      <button
                        onClick={() => navigate('/dashboard')}
                        className="w-full border-2 border-black py-6 font-black uppercase tracking-widest text-xs hover:bg-gray-50 transition"
                      >
                        Modify Registry Entry
                      </button>
                    )}
                  </>
                ) : (
                  <div className="space-y-4">
                    <button
                      onClick={handleClaim}
                      className="w-full bg-black text-white py-6 font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition flex items-center justify-center gap-4"
                    >
                      {isLost ? 'I Foundation This Item' : 'This Item Belongs to Me'}
                    </button>
                    <button
                      className="w-full border-2 border-black py-6 font-black uppercase tracking-widest text-xs hover:bg-gray-50 transition flex items-center justify-center gap-4"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Initiate Security Inquiry
                    </button>
                  </div>
                )}
              </div>
            )}

            {isResolved && (
              <div className="bg-gray-100 p-8 border-l-4 border-green-600">
                <p className="text-xs font-black uppercase tracking-widest mb-2">Record Status: ARCHIVED</p>
                <p className="text-sm font-bold opacity-60">This item has been successfully returned and the registry entry is now locked.</p>
              </div>
            )}

            {token && !isResolved && (
               <div className="mt-8">
                 <AIMatchButton postId={post.id} token={token} />
               </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
