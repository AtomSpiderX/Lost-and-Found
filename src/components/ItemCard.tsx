import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface Post {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  date: string;
  image: string | null;
  type: 'LOST' | 'FOUND';
  status: string;
  User?: { name: string };
  createdAt: string;
}

export const ItemCard: React.FC<{ post: Post }> = ({ post }) => {
  const isLost = post.type === 'LOST';

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group"
    >
      <Link to={`/item/${post.id}`} className="block h-full border-2 border-black bg-white p-5 relative transition-colors hover:bg-gray-50">
        <div className={`absolute -top-3 left-4 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest text-white ${isLost ? 'bg-red-500' : post.status === 'RESOLVED' ? 'bg-green-600' : 'bg-blue-500'}`}>
          {post.status === 'RESOLVED' ? 'Resolved' : post.type}
        </div>

        <div className="aspect-video overflow-hidden bg-gray-100 mb-5 border-b border-black/10">
          {post.image ? (
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300">
              <span className="font-black text-xs uppercase tracking-widest">No Image Provided</span>
            </div>
          )}
        </div>

        <div className="mb-4">
           <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">{post.category}</p>
           <h3 className="text-xl font-black leading-none uppercase tracking-tight">{post.title}</h3>
        </div>

        <p className="line-clamp-2 text-xs text-gray-500 mb-6 font-medium leading-relaxed">
          {post.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-black text-[9px] font-black uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3" />
            {post.location}
          </div>
          <span className="opacity-50">
            {new Date(post.createdAt).toLocaleDateString()}
          </span>
        </div>
      </Link>
    </motion.div>
  );
};
