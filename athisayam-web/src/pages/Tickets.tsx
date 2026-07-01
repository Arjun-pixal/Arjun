import React from 'react';
import { motion } from 'framer-motion';
import { Check, Ticket, Users, CreditCard } from 'lucide-react';
import RippleButton from '../components/ui/RippleButton';
import WaveDivider from '../components/ui/WaveDivider';

const Tickets: React.FC = () => {
  const pricing = [
    {
      type: 'Adult',
      price: '₹750',
      features: ['Unlimited Water Rides', 'Unlimited Dry Rides', 'Locker Access (Chargeable)', 'Coutrallam Entry'],
      featured: true
    },
    {
      type: 'Child',
      price: '₹600',
      features: ['Unlimited Water Rides', 'Unlimited Dry Rides', 'Height: 3ft to 4.5ft', 'Coutrallam Entry'],
      featured: false
    },
    {
      type: 'Senior / Student',
      price: '₹550',
      features: ['Valid ID Required', 'All Basic Attractions', 'Park Guidelines Apply', 'Special Care Assistance'],
      featured: false
    }
  ];

  return (
    <div className="pt-20">
      <section className="bg-brand-primary py-24 text-white relative overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-black mb-6"
          >
            Tickets & Pricing
          </motion.h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Book online and skip the queue. One ticket, endless memories.</p>
        </div>
        <WaveDivider color="#ffffff" />
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, i) => (
              <motion.div
                key={plan.type}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-10 rounded-[3rem] border-2 transition-all duration-300 ${
                  plan.featured
                  ? 'border-brand-primary bg-white shadow-2xl scale-105'
                  : 'border-slate-100 bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-start mb-8">
                  <h3 className="text-2xl font-black text-brand-deep">{plan.type}</h3>
                  {plan.featured && (
                    <span className="bg-brand-sunny text-brand-deep text-xs font-black px-3 py-1 rounded-full uppercase">Most Popular</span>
                  )}
                </div>
                <div className="mb-8">
                  <span className="text-5xl font-black text-brand-deep">{plan.price}</span>
                  <span className="text-gray-500 ml-2">/ person</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-600">
                      <Check size={18} className="text-green-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <RippleButton
                  variant={plan.featured ? 'accent' : 'primary'}
                  className="w-full"
                >
                  Book Now
                </RippleButton>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-slate-50 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-brand-primary/10 rounded-2xl text-brand-primary">
                <Users size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-deep">Group Bookings</h4>
                <p className="text-gray-600">Planning a school trip or corporate event? Get special discounts.</p>
              </div>
            </div>
            <RippleButton variant="outline">Enquire Now</RippleButton>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-brand-deep mb-12">Payment Methods</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center gap-3">
               <CreditCard className="text-brand-primary" size={32} />
               <span className="font-bold text-gray-700">Cards</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center gap-3">
               <Ticket className="text-brand-accent" size={32} />
               <span className="font-bold text-gray-700">UPI</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center gap-3">
               <Users className="text-brand-sunny" size={32} />
               <span className="font-bold text-gray-700">Net Banking</span>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center gap-3">
               <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">$</div>
               <span className="font-bold text-gray-700">Cash (Counter)</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tickets;
