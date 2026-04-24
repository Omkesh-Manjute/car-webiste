import { motion } from 'framer-motion';
import { Search, ChevronRight, Play, Star, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -skew-x-12 transform translate-x-20 z-0" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-50 rounded-full blur-[100px] opacity-60" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-50 border border-brand-100 rounded-full text-brand-600 text-xs font-black uppercase tracking-widest mb-6">
              <Star size={14} className="fill-brand-500" />
              India's Most Trusted Car Marketplace
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-display font-black text-slate-900 leading-[0.9] mb-6">
              Drive Your <br />
              <span className="text-brand-500 italic">Ambition.</span>
            </h1>
            
            <p className="text-xl text-slate-500 max-w-lg mb-10 font-medium leading-relaxed">
              Experience the future of automotive luxury. Verified vehicles, 
              transparent pricing, and world-class service tailored for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search brand, model..."
                  className="w-full pl-12 pr-4 py-5 bg-white border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-brand-500 transition-all text-slate-900 font-bold shadow-sm"
                />
              </div>
              <Link to="/cars" className="px-8 py-5 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-brand-500/30 transition-all flex items-center justify-center gap-2 uppercase tracking-tighter">
                Find Cars
                <ChevronRight size={20} />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900">Verified</p>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">History</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900">Instant</p>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Approval</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900">
                  <Play size={20} />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900">Test</p>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Drive</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2070&auto=format&fit=crop" 
                alt="Premium Porsche" 
                className="w-full h-full object-cover aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              {/* Overlay Stat Card */}
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur-md rounded-3xl border border-white/50 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-1">Weekly Spotlight</h4>
                    <p className="text-xl font-display font-bold text-slate-900">Porsche 911 Turbo S</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-brand-600 uppercase tracking-widest mb-1">Starting</p>
                    <p className="text-xl font-display font-bold text-slate-900">₹3.8 Cr*</p>
                  </div>
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "85%" }}
                    transition={{ duration: 1.5, delay: 1 }}
                    className="h-full bg-brand-500" 
                  />
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-2 text-center tracking-[0.2em]">High Demand: 12 Inquiries Today</p>
              </motion.div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-brand-500 rounded-full p-6 flex flex-col items-center justify-center text-center shadow-2xl shadow-brand-500/40 z-20"
            >
              <span className="text-white text-3xl font-black leading-none">50+</span>
              <span className="text-brand-100 text-[10px] font-black uppercase tracking-tighter mt-1">Luxury <br />Brands</span>
            </motion.div>

            {/* Background Circle Decoration */}
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
