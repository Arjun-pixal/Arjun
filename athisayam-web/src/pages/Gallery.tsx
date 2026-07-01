import React from 'react';
import { motion } from 'framer-motion';
import WaveDivider from '../components/ui/WaveDivider';

const Gallery: React.FC = () => {
  const photos = [
    { id: 1, title: 'Main Entrance', url: 'https://placehold.co/800x600/0077be/ffffff?text=Entrance' },
    { id: 2, title: 'Wave Pool Fun', url: 'https://placehold.co/800x600/00a8cc/ffffff?text=Wave+Pool' },
    { id: 3, title: 'Coutrallam Falls', url: 'https://placehold.co/800x600/7fffd4/003366?text=Coutrallam' },
    { id: 4, title: 'Kids Play Area', url: 'https://placehold.co/800x600/ffd700/003366?text=Kids+Play' },
    { id: 5, title: 'Thrill Rides', url: 'https://placehold.co/800x600/ff7f50/ffffff?text=Thrill+Rides' },
    { id: 6, title: 'Family Moments', url: 'https://placehold.co/800x600/003366/ffffff?text=Family' },
    { id: 7, title: 'Aerial View', url: 'https://placehold.co/800x600/0077be/ffffff?text=Aerial' },
    { id: 8, title: 'Summer Splash', url: 'https://placehold.co/800x600/00a8cc/ffffff?text=Splash' },
    { id: 9, title: 'Night View', url: 'https://placehold.co/800x600/003366/ffffff?text=Night+View' },
  ];

  return (
    <div className="pt-20">
      <section className="bg-brand-secondary py-24 text-white relative text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-6"
          >
            Photo Gallery
          </motion.h1>
          <p className="text-xl text-blue-100">Glimpses of fun and excitement at Athisayam.</p>
        </div>
        <WaveDivider color="#f8fafc" />
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {photos.map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg cursor-pointer"
              >
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <h3 className="text-white font-bold text-xl">{photo.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
