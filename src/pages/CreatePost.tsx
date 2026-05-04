import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.tsx';
import { api } from '../services/api.ts';
import { Camera, MapPin, Calendar, Tag, Info, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export const CreatePost: React.FC = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'ID Card',
    location: '',
    date: new Date().toISOString().split('T')[0],
    contactInfo: '',
    type: 'LOST' as 'LOST' | 'FOUND',
    image: '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setFormData({ ...formData, image: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setLoading(true);
    try {
      await api.post('/items', formData, token);
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Failed to post item');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
           <h1 className="text-8xl font-black tracking-tighter mb-4 uppercase leading-[0.8]">Post<br />Report.</h1>
           <p className="text-gray-400 uppercase text-[10px] tracking-[0.3em] font-black">Distributed Items Registry Intake</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-16">
          {/* Post Type Selector */}
          <div className="flex border-2 border-black w-fit">
             <button
               type="button"
               onClick={() => setFormData({ ...formData, type: 'LOST' })}
               className={`px-12 py-4 text-xs font-black uppercase tracking-widest transition ${formData.type === 'LOST' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
             >
               Lost
             </button>
             <button
               type="button"
               onClick={() => setFormData({ ...formData, type: 'FOUND' })}
               className={`px-12 py-4 text-xs font-black uppercase tracking-widest transition ${formData.type === 'FOUND' ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
             >
               Found
             </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="md:col-span-2 border-b-2 border-black pb-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-40">Item Identification (Title)</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full bg-transparent focus:outline-none font-black uppercase tracking-widest text-sm placeholder:text-gray-200"
                placeholder="E.G. BLUE BACKPACK, IPHONE 13"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-40">Intelligence Narrative (Description)</label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-white border-2 border-black p-6 focus:outline-none font-bold text-sm"
                placeholder="DESCRIBE UNIQUE FEATURES, MARKS, OR CONTENTS..."
              />
            </div>

            <div className="border-b-2 border-black pb-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-40">Classification</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-transparent focus:outline-none font-black uppercase tracking-widest text-xs"
              >
                <option>ID Card</option>
                <option>Water Bottle</option>
                <option>Lunch Box</option>
                <option>Calculator</option>
                <option>Stationery</option>
                <option>Electronics</option>
                <option>Books</option>
                <option>Other</option>
              </select>
            </div>

            <div className="border-b-2 border-black pb-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-40">Temporal Marker (Date)</label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-transparent focus:outline-none font-black uppercase tracking-widest text-xs pr-10"
                />
                <Calendar className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
              </div>
            </div>

            <div className="border-b-2 border-black pb-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-40">Spatial Marker (Location)</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-transparent focus:outline-none font-black uppercase tracking-widest text-xs placeholder:text-gray-200"
                  placeholder="E.G. CENTRAL PARK, JFK AIRPORT"
                />
              </div>
            </div>

            <div className="border-b-2 border-black pb-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-40">Contact Channel</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={formData.contactInfo}
                  onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                  className="w-full bg-transparent focus:outline-none font-black uppercase tracking-widest text-xs placeholder:text-gray-200"
                  placeholder="PHONE OR EMAIL"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-40">Visual Specimen (Image)</label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-80 border-2 border-black border-dashed cursor-pointer bg-white hover:bg-gray-50 transition overflow-hidden">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Camera className="w-12 h-12 text-black opacity-20 mb-4" />
                      <p className="mb-2 text-xs text-black font-black uppercase tracking-widest">Capture Visual Specimen</p>
                    </div>
                  )}
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-8 font-black uppercase tracking-[0.2em] text-xs hover:bg-gray-800 transition disabled:opacity-50"
          >
            {loading ? 'Transmitting Data...' : 'Commit to Database'}
          </button>
        </form>
      </div>
    </div>
  );
};
