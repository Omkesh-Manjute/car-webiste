import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cars, formatPrice } from '../data/cars';
import { 
  Fuel, 
  Settings2, 
  Users, 
  ArrowLeft, 
  Phone, 
  MessageSquare, 
  Shield, 
  Zap, 
  Gauge, 
  Activity, 
  Briefcase,
  Star,
  CheckCircle2,
  X,
  Share2,
  Heart,
  ArrowUpRight
} from 'lucide-react';

export default function CarDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showEnquiry, setShowEnquiry] = useState(false);

  const car = cars.find((c) => c.id === Number(id));

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-100">
            <X className="text-slate-300" size={40} />
          </div>
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-3">Car Not Found</h2>
          <p className="text-slate-500 mb-8">The vehicle you are looking for has been sold or moved.</p>
          <Link
            to="/cars"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-500 text-white rounded-2xl font-bold hover:shadow-xl hover:shadow-brand-500/20 transition-all"
          >
            <ArrowLeft size={20} />
            Browse All Cars
          </Link>
        </div>
      </div>
    );
  }

  const relatedCars = cars.filter((c) => c.brand === car.brand && c.id !== car.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-slate-900 pt-32 pb-20">
      {/* Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Link to="/cars" className="inline-flex items-center gap-2 text-slate-400 hover:text-brand-500 transition-colors group">
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                <span className="text-xs font-black uppercase tracking-[0.2em]">Inventory</span>
              </Link>
              <span className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
              <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">{car.brand}</span>
            </div>
            
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-brand-50 text-brand-600 text-[10px] font-black uppercase tracking-widest rounded-lg">
                Model {car.year}
              </span>
              <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-lg">
                Verified
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black text-slate-900 leading-none">
              {car.name}
            </h1>
          </div>
          
          <div className="flex flex-col md:items-end gap-2">
            <p className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">On-road Price</p>
            <p className="text-5xl md:text-6xl font-display font-bold text-brand-500">{formatPrice(car.price)}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Media */}
          <div className="lg:col-span-8 space-y-8">
            <div className="relative aspect-[16/10] bg-slate-50 rounded-[3rem] overflow-hidden border border-slate-100 group shadow-2xl shadow-slate-200/50">
              <img
                src={car.gallery[selectedImage]}
                alt={car.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              
              <div className="absolute top-8 right-8 flex flex-col gap-3">
                <button className="w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-900 hover:bg-brand-500 hover:text-white transition-all shadow-xl">
                  <Heart size={20} />
                </button>
                <button className="w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-900 hover:bg-brand-500 hover:text-white transition-all shadow-xl">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
              {car.gallery.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative shrink-0 w-32 aspect-[16/10] rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                    selectedImage === index 
                      ? 'border-brand-500 shadow-xl shadow-brand-500/20' 
                      : 'border-slate-100 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Description Card */}
            <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100">
              <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
                <Shield size={24} className="text-brand-500" />
                About This Vehicle
              </h3>
              <p className="text-slate-500 leading-relaxed text-xl font-medium">
                {car.description}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                {[
                  { label: "Engine", value: car.engine, icon: Zap },
                  { label: "Transmission", value: car.transmission, icon: Settings2 },
                  { label: "Mileage", value: car.mileage, icon: Activity },
                  { label: "Seating", value: `${car.seats} Person`, icon: Users }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <item.icon size={20} className="text-brand-500 mb-3" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{item.label}</p>
                    <p className="text-sm font-bold text-slate-900">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interaction */}
          <div className="lg:col-span-4 space-y-8 sticky top-32 h-fit">
            {/* Action Box */}
            <div className="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <div className="mb-8">
                <p className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">Monthly EMI from</p>
                <p className="text-4xl font-display font-bold text-slate-900">₹{(car.price / 60).toFixed(0)} <span className="text-lg font-medium text-slate-500">/mo</span></p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => setShowEnquiry(true)}
                  className="w-full py-5 bg-brand-500 text-white rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-brand-600 shadow-xl shadow-brand-500/30 transition-all flex items-center justify-center gap-3"
                >
                  <Phone size={24} />
                  Book Now
                </button>
                <button
                  onClick={() => navigate(`/contact?car=${car.name}`)}
                  className="w-full py-5 bg-white text-slate-900 border-2 border-slate-100 rounded-2xl font-black text-lg uppercase tracking-widest hover:border-brand-500 hover:text-brand-500 transition-all flex items-center justify-center gap-3"
                >
                  <MessageSquare size={24} />
                  Test Drive
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100 space-y-4">
                {[
                  "7-Day Money Back Guarantee",
                  "Free Delivery within City",
                  "Verified Service History",
                  "Roadside Assistance Included"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                    <span className="text-xs font-bold text-slate-600">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Details */}
            <div className="p-10 bg-slate-900 rounded-[3rem] text-white">
              <h3 className="text-xl font-display font-bold mb-8">Performance Specs</h3>
              <div className="space-y-6">
                {Object.entries(car.specs).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between group">
                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="text-sm font-bold text-white">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Vehicles */}
        {relatedCars.length > 0 && (
          <div className="mt-24">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-4xl font-display font-bold text-slate-900">
                Similar <span className="text-brand-500">Deals</span>
              </h2>
              <Link to="/cars" className="text-brand-500 font-black uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all">
                Explore More <ArrowUpRight size={20} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedCars.map((relatedCar) => (
                <div key={relatedCar.id}>
                  <Link to={`/car/${relatedCar.id}`} className="group block">
                    <div className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 hover:border-brand-200 transition-all shadow-lg">
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={relatedCar.image}
                          alt={relatedCar.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-8">
                        <p className="text-[10px] font-black text-brand-500 uppercase tracking-widest mb-1">{relatedCar.brand}</p>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">{relatedCar.name}</h3>
                        <p className="text-2xl font-display font-bold text-brand-500">{formatPrice(relatedCar.price)}</p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modern Enquiry Modal */}
      <AnimatePresence>
        {showEnquiry && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEnquiry(false)}
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-white border border-slate-100 rounded-[3rem] shadow-2xl p-12 overflow-hidden"
            >
              <button
                onClick={() => setShowEnquiry(false)}
                className="absolute top-8 right-8 p-2 text-slate-400 hover:text-slate-900 transition-colors"
              >
                <X size={28} />
              </button>

              <div className="relative">
                <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mb-8">
                  <Phone size={32} className="text-brand-500" />
                </div>
                <h3 className="text-3xl font-display font-bold text-slate-900 mb-2">Request Booking</h3>
                <p className="text-slate-500 mb-8 font-medium">Model: <span className="text-brand-500">{car.name}</span></p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert('Request sent successfully!');
                    setShowEnquiry(false);
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-500 transition-all font-bold"
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      required
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-500 transition-all font-bold"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-500 transition-all font-bold"
                  />
                  <button
                    type="submit"
                    className="w-full py-5 bg-brand-500 text-white rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-brand-600 transition-all shadow-xl shadow-brand-500/30 flex items-center justify-center gap-3"
                  >
                    Confirm Booking
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
