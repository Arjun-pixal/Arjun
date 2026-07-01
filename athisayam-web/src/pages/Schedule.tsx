import React from 'react';
import { motion } from 'framer-motion';
import { schedules, snackBarHours, weatherPolicy } from '../data/schedule';
import WaveDivider from '../components/ui/WaveDivider';
import WaterRippleBackground from '../animations/WaterRippleBackground';
import { Clock, Calendar, AlertTriangle, Coffee } from 'lucide-react';

const Schedule: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="relative py-24 bg-brand-deep overflow-hidden text-center text-white">
        <div className="absolute inset-0 opacity-20">
          <WaterRippleBackground />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-6"
          >
            Park Timings
          </motion.h1>
          <p className="text-xl text-blue-200">Plan your visit around our seasonal schedules.</p>
        </div>
        <WaveDivider color="#ffffff" />
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {schedules.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
                    <Calendar size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-brand-deep">{s.season}</h3>
                    <p className="text-gray-600 font-medium">{s.period}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 text-brand-accent font-black text-3xl">
                    <Clock /> {s.hours}
                  </div>
                  {s.notes && <p className="text-sm text-gray-500 mt-2">{s.notes}</p>}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            <div className="bg-brand-aqua/10 p-8 rounded-[2rem] border-2 border-brand-aqua/20">
              <div className="flex items-center gap-4 mb-4">
                <Coffee className="text-brand-deep" />
                <h3 className="text-xl font-bold text-brand-deep">Snack Bar Hours</h3>
              </div>
              <p className="text-3xl font-black text-brand-primary">{snackBarHours}</p>
              <p className="text-gray-600 mt-2">Available throughout the park at multiple locations.</p>
            </div>
            <div className="bg-brand-sunny/10 p-8 rounded-[2rem] border-2 border-brand-sunny/20">
              <div className="flex items-center gap-4 mb-4">
                <AlertTriangle className="text-brand-deep" />
                <h3 className="text-xl font-bold text-brand-deep">Weather Policy</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">{weatherPolicy}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Schedule;
