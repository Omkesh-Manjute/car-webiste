import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Menu, X, Search, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Browse Cars', path: '/cars' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-xl py-3 shadow-sm border-b border-gray-100' : 'bg-white py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-brand-500/20">
              <Car className="text-white w-6 h-6" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-slate-900">
              Drive<span className="text-brand-500">Deals</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-bold transition-all ${
                    location.pathname === link.path 
                      ? 'text-brand-500' 
                      : 'text-slate-600 hover:text-brand-500'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link to="/contact" className="px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-sm font-black flex items-center gap-2 transition-all hover:shadow-xl hover:shadow-brand-500/30 uppercase tracking-wider">
              Get Best Deals
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsOpen(true)} className="md:hidden p-2 text-slate-600 hover:text-brand-500">
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] md:hidden bg-white flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
                  <Car className="text-white w-5 h-5" />
                </div>
                <span className="font-display font-bold text-xl text-slate-900">DriveDeals</span>
              </Link>
              <button onClick={() => setIsOpen(false)} className="p-2 text-slate-400 hover:text-slate-900">
                <X size={28} />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-display font-bold text-slate-800 hover:text-brand-500 py-2"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link 
              to="/cars" 
              onClick={() => setIsOpen(false)}
              className="mt-auto w-full py-5 bg-brand-500 text-white rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-xl shadow-brand-500/20 uppercase tracking-widest"
            >
              <Search size={24} />
              Browse Inventory
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
