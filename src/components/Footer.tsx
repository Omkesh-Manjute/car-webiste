import { Link } from 'react-router-dom';
import { Car, Instagram, Twitter, Facebook, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
                <Car className="text-white w-6 h-6" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-slate-900">
                Drive<span className="text-brand-500">Deals</span>
              </span>
            </Link>
            <p className="text-slate-500 leading-relaxed font-medium">
              We provide the most premium car buying and selling experience. 
              Find your dream ride with DriveDeals.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-500 hover:text-white hover:border-brand-500 transition-all shadow-sm">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Browse Cars', 'Sell Your Car', 'Contact Us'].map((link) => (
                <li key={link}>
                  <Link to={link === 'Home' ? '/' : link === 'Browse Cars' ? '/cars' : '/contact'} className="text-slate-500 hover:text-brand-500 font-bold transition-colors flex items-center gap-2 group">
                    <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8">Get In Touch</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 uppercase tracking-widest mb-1">Visit Us</p>
                  <p className="text-slate-500 font-medium">123 Luxury Hub, South Delhi, India</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 uppercase tracking-widest mb-1">Call Anytime</p>
                  <p className="text-slate-500 font-medium">+91 98765 43210</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-8">Newsletter</h4>
            <p className="text-slate-500 font-medium mb-6">Subscribe to get latest deals and updates.</p>
            <div className="space-y-3">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:border-brand-500 transition-all font-bold shadow-sm"
              />
              <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-brand-500 transition-all shadow-lg active:scale-95">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 font-bold text-sm">
            © {currentYear} DriveDeals. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-slate-400 hover:text-slate-900 font-bold text-sm">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-slate-900 font-bold text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
