import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Car, formatPrice } from '../data/cars';
import { Fuel, Settings2, Users, ArrowRight, Star, Heart } from 'lucide-react';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <Link to={`/car/${car.id}`} className="group block">
      <motion.div 
        whileHover={{ y: -10 }}
        className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 hover:border-brand-200 transition-all duration-500 shadow-lg hover:shadow-2xl"
      >
        {/* Image Section */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={car.image}
            alt={car.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {car.featured && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-brand-500/20">
                <Star size={12} fill="currentColor" />
                Featured
              </div>
            )}
            <div className="px-3 py-1.5 bg-white/90 backdrop-blur-md border border-white text-slate-900 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-sm">
              {car.year}
            </div>
          </div>

          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-500 transition-colors shadow-lg">
            <Heart size={20} />
          </button>

          {/* Brand Badge */}
          <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md border border-white rounded-full text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
            {car.brand}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-display font-bold text-slate-900 group-hover:text-brand-500 transition-colors">
              {car.name}
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="flex flex-col items-center gap-1 p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <Fuel size={14} className="text-brand-500" />
              <span className="text-[10px] text-slate-500 font-bold uppercase">{car.fuel}</span>
            </div>
            <div className="flex flex-col items-center gap-1 p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <Settings2 size={14} className="text-brand-500" />
              <span className="text-[10px] text-slate-500 font-bold uppercase">{car.transmission.slice(0, 4)}</span>
            </div>
            <div className="flex flex-col items-center gap-1 p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <Users size={14} className="text-brand-500" />
              <span className="text-[10px] text-slate-500 font-bold uppercase">{car.seats} S</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">On-road price</p>
              <p className="text-2xl font-display font-bold text-slate-900">{formatPrice(car.price)}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-brand-500 group-hover:text-white transition-all shadow-lg group-hover:shadow-brand-500/30">
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
