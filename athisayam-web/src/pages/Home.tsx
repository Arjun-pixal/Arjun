import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, MapPin, Users, Zap, Waves } from 'lucide-react';
import WaterRippleBackground from '../animations/WaterRippleBackground';
import RippleButton from '../components/ui/RippleButton';
import WaveDivider from '../components/ui/WaveDivider';
import { Link } from 'react-router-dom';
import { schedules } from '../data/schedule';

const Home: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-deep">
        <WaterRippleBackground />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-brand-aqua font-bold tracking-widest mb-4 uppercase"
          >
            What's up on {currentYear}
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-black text-white mb-8 leading-tight"
          >
            Experience the <span className="text-brand-sunny">Ultimate</span> Splash
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Welcome to Athisayam, the Queen of Indian Theme Parks. Dive into a world of thrill, family fun, and unforgettable memories.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <RippleButton variant="accent" size="lg" className="flex items-center gap-2">
              Book Tickets <ArrowRight size={20} />
            </RippleButton>
            <Link to="/water-rides">
              <RippleButton variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-deep">
                Explore Rides
              </RippleButton>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </motion.div>

        <WaveDivider color="#f8fafc" />
      </section>

      {/* Highlights Tiles */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Star className="text-brand-sunny" />, title: "World-class Theme Park", desc: "Award-winning attractions and safety standards." },
              { icon: <Zap className="text-brand-accent" />, title: "Unforgettable Experience", desc: "Memories that last a lifetime for your family." },
              { icon: <Users className="text-brand-primary" />, title: "Rides for All Ages", desc: "From tiny tots to thrill-seeking adults." },
              { icon: <Waves className="text-brand-secondary" />, title: "Wave Pool", desc: "The largest wave pool in the region." }
            ].map((tile, i) => (
              <motion.div
                key={i}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all group"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {tile.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-deep mb-3">{tile.title}</h3>
                <p className="text-gray-600">{tile.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Park Description / About Teaser */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -50 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <h2 className="text-4xl font-black text-brand-deep mb-6">More Than Just a Park, <br/><span className="text-brand-primary">It's a Destination.</span></h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Since 2000, Athisayam has been the premier destination for fun in Madurai. Spread across acres of lush landscape, we offer a perfect blend of high-energy water slides and classic dry rides.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                  <span className="font-semibold text-brand-deep">35+ Total Rides</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                  <span className="font-semibold text-brand-deep">Multi-cuisine Snacks</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                  <span className="font-semibold text-brand-deep">Safety First</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                  <span className="font-semibold text-brand-deep">Free Parking</span>
                </div>
              </div>
              <Link to="/about">
                <RippleButton variant="primary">Learn Our Story</RippleButton>
              </Link>
            </motion.div>
            <motion.div
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.8 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="aspect-video bg-brand-aqua rounded-[2rem] overflow-hidden shadow-2xl relative z-10">
                <img src="https://placehold.co/800x600/00a8cc/ffffff?text=Athisayam+Aerial+View" alt="Park View" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-brand-sunny/20 rounded-full blur-3xl -z-0"></div>
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-brand-primary/20 rounded-full blur-3xl -z-0"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Coutrallam Feature */}
      <section className="py-24 bg-brand-deep text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <WaterRippleBackground colors={["#ffffff", "#7fffd4", "#00a8cc"]} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">The Majestic Coutrallam</h2>
            <p className="text-xl text-blue-200">Our signature 70-foot artificial waterfall experience.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="md:col-span-2 aspect-video bg-white/10 rounded-3xl overflow-hidden">
                <img src="https://placehold.co/1200x800/003366/ffffff?text=Coutrallam+Waterfall" alt="Coutrallam" className="w-full h-full object-cover" />
             </div>
             <div className="flex flex-col justify-center gap-6">
                <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                  <h3 className="text-xl font-bold mb-2 text-brand-aqua">Natural Feel</h3>
                  <p className="text-gray-300">Designed to replicate the experience of the famous natural falls.</p>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                  <h3 className="text-xl font-bold mb-2 text-brand-aqua">Massive Scale</h3>
                  <p className="text-gray-300">70 feet of cascading water for the ultimate refresh.</p>
                </div>
                <RippleButton variant="accent">See More Rides</RippleButton>
             </div>
          </div>
        </div>
        <WaveDivider position="top" color="#ffffff" flip />
      </section>

      {/* Schedule Teaser & Weather */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <div className="inline-flex items-center gap-2 bg-brand-aqua/20 text-brand-primary px-4 py-2 rounded-full mb-6 font-bold">
                <Clock size={18} /> Plan Your Visit
              </div>
              <h2 className="text-3xl font-black text-brand-deep mb-6">Today's Operating Hours</h2>
              <div className="space-y-4 mb-8">
                {schedules.slice(0, 2).map((s, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-gray-200 pb-4">
                    <span className="font-bold text-gray-700">{s.season} ({s.period})</span>
                    <span className="text-brand-primary font-black">{s.hours}</span>
                  </div>
                ))}
              </div>
              <Link to="/schedule">
                <RippleButton variant="outline">Full Schedule</RippleButton>
              </Link>
            </div>
            <div className="md:w-1/2 w-full">
              <div className="bg-gradient-to-br from-brand-primary to-brand-secondary p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">Madurai Weather</h3>
                  <div className="flex items-center gap-6">
                    <span className="text-6xl font-black">32°C</span>
                    <div>
                      <p className="text-xl font-medium">Sunny</p>
                      <p className="opacity-80">Perfect for the pool!</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-sunny rounded-full blur-3xl opacity-30"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Contact Block */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="rounded-3xl overflow-hidden shadow-2xl h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.1234567890!2d78.1234567890!3d9.1234567890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMDcnMjQuNCJOIDc4wrAwNyc0OC4wIkU!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="Park Location"
              ></iframe>
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-black text-brand-deep mb-8">How to Find Us</h2>
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-primary/10 rounded-xl text-brand-primary">
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-deep">Address</h4>
                    <p className="text-gray-600">Paravai, Madurai–Dindigul Main Road, Tamil Nadu 625402</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-accent/10 rounded-xl text-brand-accent">
                    <Zap />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-deep">Bus Transfers</h4>
                    <p className="text-gray-600">Regular buses available from Madurai Central Bus Stand (Periyar) every 15 minutes.</p>
                  </div>
                </div>
              </div>
              <RippleButton variant="primary">Get Directions</RippleButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
