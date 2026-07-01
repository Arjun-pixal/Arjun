import React from 'react';
import { motion } from 'framer-motion';
import { waterRides } from '../data/waterRides';
import { dryRides } from '../data/dryRides';
import { Link } from 'react-router-dom';
import WaveDivider from '../components/ui/WaveDivider';
import WaterRippleBackground from '../animations/WaterRippleBackground';

interface RideListingProps {
  type: 'water' | 'dry';
}

const RideListing: React.FC<RideListingProps> = ({ type }) => {
  const rides = type === 'water' ? waterRides : dryRides;
  const title = type === 'water' ? 'Water Rides' : 'Dry Rides';
  const description = type === 'water'
    ? 'Splash, slide, and soak in our world-class water attractions.'
    : 'Thrill, spin, and soar on our exciting mechanical rides.';

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="relative py-24 bg-brand-deep overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <WaterRippleBackground />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white mb-6"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-blue-200 max-w-2xl mx-auto"
          >
            {description}
          </motion.p>
        </div>
        <WaveDivider color="#f8fafc" />
      </section>

      {/* Grid Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {rides.map((ride, i) => (
              <motion.div
                key={ride.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={ride.imagePlaceholder}
                    alt={ride.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <span className={`px-4 py-1 rounded-full text-xs font-bold text-white shadow-lg ${
                      ride.thrillLevel === 'High' ? 'bg-red-500' :
                      ride.thrillLevel === 'Medium' ? 'bg-brand-accent' : 'bg-green-500'
                    }`}>
                      {ride.thrillLevel} Thrill
                    </span>
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <span className="text-brand-primary font-bold text-sm mb-2 uppercase tracking-wider">{ride.category}</span>
                  <h3 className="text-2xl font-black text-brand-deep mb-3 group-hover:text-brand-primary transition-colors">{ride.name}</h3>
                  <p className="text-gray-600 mb-6 line-clamp-2">{ride.description}</p>
                  <Link
                    to={`/rides/${ride.id}`}
                    className="mt-auto inline-flex items-center gap-2 font-bold text-brand-accent hover:text-brand-sunny transition-colors"
                  >
                    View Details <span className="text-xl">→</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default RideListing;
