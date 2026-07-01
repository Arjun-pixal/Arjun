import React from 'react';
import { Link } from 'react-router-dom';
import { Waves, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-deep text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <Waves className="w-8 h-8 text-brand-aqua" />
              <span className="text-2xl font-bold tracking-tight">ATHISAYAM</span>
            </Link>
            <p className="text-gray-300 leading-relaxed">
              Queen of Indian Theme Parks. Experience the ultimate thrill and family fun in the heart of Madurai. Operating since 2000.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-accent transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/water-rides" className="text-gray-300 hover:text-brand-aqua transition-colors">Water Rides</Link></li>
              <li><Link to="/dry-rides" className="text-gray-300 hover:text-brand-aqua transition-colors">Dry Rides</Link></li>
              <li><Link to="/tickets" className="text-gray-300 hover:text-brand-aqua transition-colors">Tickets & Pricing</Link></li>
              <li><Link to="/schedule" className="text-gray-300 hover:text-brand-aqua transition-colors">Park Timings</Link></li>
              <li><Link to="/gallery" className="text-gray-300 hover:text-brand-aqua transition-colors">Photo Gallery</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-brand-accent shrink-0" />
                <span>Paravai, Madurai–Dindigul Main Road, Madurai, Tamil Nadu 625402</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-brand-accent shrink-0" />
                <span>+91 452 2463848 / 49</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-brand-accent shrink-0" />
                <span>info@athisayampark.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6">Stay Updated</h3>
            <p className="text-gray-300 mb-4 text-sm">Subscribe to get special offers and event updates.</p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-aqua transition-colors"
              />
              <button className="bg-brand-primary hover:bg-brand-secondary text-white font-bold py-2 rounded-lg transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Athisayam Water & Amusement Park. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
