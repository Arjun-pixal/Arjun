import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Waves } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Water Rides', path: '/water-rides' },
    { name: 'Dry Rides', path: '/dry-rides' },
    { name: 'Tickets', path: '/tickets' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <Waves className={`w-8 h-8 transition-colors ${scrolled ? 'text-brand-primary' : 'text-white'}`} />
            <span className={`text-2xl font-bold tracking-tight transition-colors ${scrolled ? 'text-brand-deep' : 'text-white'}`}>
              ATHISAYAM
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-brand-accent ${
                  scrolled ? 'text-brand-deep' : 'text-white'
                } ${location.pathname === link.path ? 'text-brand-accent' : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/tickets"
              className="bg-brand-accent text-white px-6 py-2 rounded-full font-bold hover:bg-brand-sunny hover:text-brand-deep transition-all transform hover:scale-105"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Nav Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled ? 'text-brand-deep' : 'text-white'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-brand-deep hover:bg-brand-aqua/20 rounded-md transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/tickets"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-brand-primary text-white px-6 py-3 rounded-xl font-bold mt-4"
              >
                Book Tickets
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
