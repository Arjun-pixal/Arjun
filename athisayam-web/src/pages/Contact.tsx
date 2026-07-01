import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import RippleButton from '../components/ui/RippleButton';
import WaveDivider from '../components/ui/WaveDivider';

const Contact: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="bg-brand-accent py-24 text-white relative text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-black mb-6"
          >
            Get in Touch
          </motion.h1>
          <p className="text-xl text-orange-100">We're here to help you plan the perfect day out.</p>
        </div>
        <WaveDivider color="#ffffff" />
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-black text-brand-deep mb-8">Contact Information</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-brand-primary/10 rounded-2xl text-brand-primary">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-deep mb-1">Visit Us</h4>
                    <p className="text-gray-600 leading-relaxed">Paravai, Madurai–Dindigul Main Road,<br />Tamil Nadu 625402, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-brand-accent/10 rounded-2xl text-brand-accent">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-deep mb-1">Call Us</h4>
                    <p className="text-gray-600">+91 452 2463848 / 49</p>
                    <p className="text-gray-600">+91 98421 46384</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-brand-sunny/10 rounded-2xl text-brand-sunny">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-deep mb-1">Email Us</h4>
                    <p className="text-gray-600">info@athisayampark.com</p>
                    <p className="text-gray-600">support@athisayampark.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-slate-50 rounded-3xl border border-slate-100">
                <h4 className="text-xl font-bold text-brand-deep mb-4 flex items-center gap-2">
                  <Clock className="text-brand-primary" /> Enquiry Hours
                </h4>
                <p className="text-gray-600">Our customer support team is available from 9:00 AM to 7:00 PM every day to assist with your bookings and queries.</p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white shadow-2xl rounded-[3rem] p-8 md:p-12 border border-slate-50"
            >
              <h2 className="text-3xl font-black text-brand-deep mb-8">Send a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-primary transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-primary transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Subject</label>
                  <select className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-primary transition-all">
                    <option>General Enquiry</option>
                    <option>Ticket Booking</option>
                    <option>Group Booking</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                  <textarea rows={4} placeholder="How can we help you?" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-primary transition-all resize-none"></textarea>
                </div>
                <RippleButton variant="primary" size="lg" className="w-full flex items-center justify-center gap-2">
                  Send Message <Send size={20} />
                </RippleButton>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Map */}
      <section className="h-[500px] w-full grayscale hover:grayscale-0 transition-all duration-700">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.1234567890!2d78.1234567890!3d9.1234567890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMDcnMjQuNCJOIDc4wrAwNyc0OC4wIkU!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          title="Google Maps"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
