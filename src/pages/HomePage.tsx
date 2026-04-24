import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import CarCard from '../components/CarCard';
import { cars } from '../data/cars';
import { 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  Clock, 
  TrendingUp, 
  ChevronRight
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function HomePage() {
  const featuredCars = cars.filter(car => car.featured).slice(0, 3);

  return (
    <div className="bg-white">
      <Hero />

      {/* Featured Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <motion.div {...fadeInUp}>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 rounded-lg text-brand-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                Handpicked
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 leading-tight">
                Featured <span className="text-brand-500">Deals</span>
              </h2>
              <p className="text-slate-500 mt-4 text-lg font-medium max-w-xl">
                Our experts have handpicked these amazing deals just for you. 
                Quality tested and verified.
              </p>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <Link to="/cars" className="inline-flex items-center gap-2 text-brand-500 font-black uppercase tracking-widest text-sm group hover:gap-4 transition-all">
                View All Cars
                <ChevronRight size={20} />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CarCard car={car} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-100/50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div {...fadeInUp}>
              <span className="text-brand-500 font-black text-xs uppercase tracking-[0.3em] mb-4 block">The Advantage</span>
              <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-6">
                Why DriveDeals?
              </h2>
              <p className="text-slate-500 text-lg font-medium">
                We're redefining the car buying experience with trust, 
                transparency, and technology.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "100% Verified", desc: "Every car goes through a rigorous 200-point inspection check." },
              { icon: Award, title: "Best Prices", desc: "No middleman, no hidden fees. Get the most competitive market rates." },
              { icon: Clock, title: "Quick Process", desc: "Paperwork, finance, and delivery - all handled in under 24 hours." },
              { icon: TrendingUp, title: "High Resale", desc: "Vehicles maintained by us fetch 20% higher value in the market." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-500 mb-8 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: "Cars Sold", value: "10K+", sub: "Trusted by families" },
              { label: "Expert Staff", value: "250+", sub: "Automotive pros" },
              { label: "Happy Clients", value: "4.9/5", sub: "User satisfaction" },
              { label: "Luxury Brands", value: "45+", sub: "World-class lineup" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <p className="text-5xl font-display font-black text-brand-500 mb-2">{stat.value}</p>
                <p className="text-lg font-bold text-white mb-1">{stat.label}</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-black">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-brand-500 rounded-[3rem] p-12 md:p-20 overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center gap-12"
          >
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-600/50 -skew-x-12 translate-x-20" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-brand-400 rounded-full blur-[80px] opacity-40" />

            <div className="relative z-10 flex-1">
              <h2 className="text-4xl md:text-6xl font-display font-black text-white leading-tight mb-6">
                Ready to find your <br />next dream ride?
              </h2>
              <p className="text-brand-100 text-xl font-medium mb-10 max-w-lg">
                Join thousands of happy customers who found their perfect 
                match through DriveDeals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/cars" className="px-10 py-5 bg-white text-brand-600 rounded-2xl font-black text-lg shadow-xl hover:bg-brand-50 transition-all flex items-center justify-center gap-2 uppercase tracking-tighter">
                  Browse Inventory
                  <ArrowRight size={20} />
                </Link>
                <Link to="/contact" className="px-10 py-5 bg-brand-600 text-white border border-brand-400 rounded-2xl font-black text-lg hover:bg-brand-700 transition-all flex items-center justify-center gap-2 uppercase tracking-tighter">
                  Contact Sales
                </Link>
              </div>
            </div>

            <div className="relative z-10 hidden lg:block w-96 h-96">
              <div className="absolute inset-0 bg-white/10 rounded-full animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop" 
                alt="Premium Car" 
                className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white animate-float"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
