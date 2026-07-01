import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { waterRides } from '../data/waterRides';
import { dryRides } from '../data/dryRides';
import { ArrowLeft, Clock, ShieldCheck, Users } from 'lucide-react';
import RippleButton from '../components/ui/RippleButton';
import WaveDivider from '../components/ui/WaveDivider';

const RideDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const ride = [...waterRides, ...dryRides].find(r => r.id === id);

  if (!ride) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="text-4xl font-bold">Ride not found</h1>
        <Link to="/" className="text-brand-primary mt-4 block">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to={waterRides.some(r => r.id === id) ? '/water-rides' : '/dry-rides'} className="inline-flex items-center gap-2 text-brand-primary font-bold mb-8 hover:gap-4 transition-all">
            <ArrowLeft size={20} /> Back to Rides
          </Link>

          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:w-1/2 w-full"
            >
              <div className="aspect-square md:aspect-video lg:aspect-square bg-white rounded-[3rem] overflow-hidden shadow-2xl">
                <img src={ride.imagePlaceholder} alt={ride.name} className="w-full h-full object-cover" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:w-1/2 w-full"
            >
              <div className="inline-block px-4 py-1 bg-brand-aqua/30 text-brand-deep rounded-full text-sm font-bold mb-4 uppercase tracking-widest">
                {ride.category}
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-brand-deep mb-6">{ride.name}</h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                {ride.description} We've designed this attraction to provide maximum fun while ensuring the highest safety standards for all our visitors. Come and experience the magic!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="p-3 bg-red-100 text-red-600 rounded-xl">
                    <ShieldCheck />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Thrill Level</p>
                    <p className="font-bold text-brand-deep">{ride.thrillLevel}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="p-3 bg-brand-primary/10 text-brand-primary rounded-xl">
                    <Users />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Best For</p>
                    <p className="font-bold text-brand-deep">{ride.category} Fun</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="p-3 bg-brand-sunny/20 text-brand-sunny rounded-xl">
                    <Clock />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-bold text-brand-deep">~5-10 Mins</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <RippleButton variant="accent" size="lg">Book Tickets Now</RippleButton>
                <RippleButton variant="outline" size="lg">Park Guidelines</RippleButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Safety & Info Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-brand-deep mb-12 text-center underline decoration-brand-aqua decoration-8 underline-offset-8">Safety Guidelines</h2>
          <div className="space-y-6">
            {[
              "Children under 4 feet must be accompanied by an adult.",
              "Please follow the instructions of our trained ride operators at all times.",
              "Proper swimwear is required for all water attractions.",
              "People with heart conditions or back problems are advised not to use high-thrill rides.",
              "No loose items or jewelry permitted on the ride."
            ].map((rule, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border-l-4 border-brand-primary">
                <span className="font-black text-brand-primary">{i + 1}.</span>
                <p className="text-gray-700 font-medium">{rule}</p>
              </div>
            ))}
          </div>
        </div>
        <WaveDivider color="#f8fafc" />
      </section>
    </div>
  );
};

export default RideDetail;
