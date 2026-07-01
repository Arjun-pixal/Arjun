import React from 'react';
import { motion } from 'framer-motion';
import WaveDivider from '../components/ui/WaveDivider';

const About: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="bg-brand-deep py-24 text-white relative text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-black mb-6"
          >
            Our Story
          </motion.h1>
          <p className="text-xl text-blue-200">Queen of Indian Theme Parks since 2000.</p>
        </div>
        <WaveDivider color="#ffffff" />
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-8">
            <p>
              Athisayam is the first and largest water & amusement park in the heart of Madurai, Tamil Nadu. Since our inception in 2000, we have been dedicated to providing a safe, fun, and memorable experience for families and thrill-seekers alike.
            </p>
            <h2 className="text-3xl font-black text-brand-deep mt-12 mb-6">Our Legacy</h2>
            <p>
              Located just 20 minutes from the historic city of Madurai, Athisayam spans over acres of beautifully landscaped grounds. Our signature attraction, the 70-foot artificial waterfall "Coutrallam," has become a landmark in the region, offering the refreshing experience of natural falls in a controlled, safe environment.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
              <div className="bg-slate-50 p-8 rounded-3xl">
                <h3 className="text-xl font-bold text-brand-primary mb-4">Our Mission</h3>
                <p>To provide world-class entertainment and joy to every visitor through innovative rides and exceptional hospitality.</p>
              </div>
              <div className="bg-slate-50 p-8 rounded-3xl">
                <h3 className="text-xl font-bold text-brand-primary mb-4">Our Vision</h3>
                <p>To be the premier destination for leisure and family fun in Southern India, constantly evolving with new thrills.</p>
              </div>
            </div>
            <p>
              With over 35 water and dry rides, we cater to all age groups. From the high-intensity Cyclone and Boomerang to the relaxing Lazy River and classic Carousel, there is something for everyone at Athisayam.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
