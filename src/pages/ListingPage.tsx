import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cars, brands, transmissionTypes, fuelTypes } from '../data/cars';
import CarCard from '../components/CarCard';
import { Search, X, SlidersHorizontal } from 'lucide-react';

export default function ListingPage() {
  const [search, setSearch] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [selectedTransmission, setSelectedTransmission] = useState('All');
  const [selectedFuel, setSelectedFuel] = useState('All');
  const [priceRange, setPriceRange] = useState(10000000); // 1 Crore max
  const [showFilters, setShowFilters] = useState(false);

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchesSearch = car.name.toLowerCase().includes(search.toLowerCase()) ||
                          car.brand.toLowerCase().includes(search.toLowerCase());
      const matchesBrand = selectedBrand === 'All Brands' || car.brand === selectedBrand;
      const matchesTransmission = selectedTransmission === 'All' || car.transmission === selectedTransmission;
      const matchesFuel = selectedFuel === 'All' || car.fuel === selectedFuel;
      const matchesPrice = car.price <= priceRange;

      return matchesSearch && matchesBrand && matchesTransmission && matchesFuel && matchesPrice;
    });
  }, [search, selectedBrand, selectedTransmission, selectedFuel, priceRange]);

  const clearFilters = () => {
    setSearch('');
    setSelectedBrand('All Brands');
    setSelectedTransmission('All');
    setSelectedFuel('All');
    setPriceRange(10000000);
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 rounded-lg text-brand-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              Inventory
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 leading-tight">
              Explore Our <br />
              <span className="text-brand-500">Premium Fleet</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Available Vehicles</p>
              <p className="text-3xl font-display font-bold text-slate-900">{filteredCars.length}</p>
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden p-4 bg-slate-900 text-white rounded-2xl shadow-xl shadow-slate-900/20"
            >
              <SlidersHorizontal size={24} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Desktop Filters */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-32">
            <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-display font-bold text-slate-900">Filters</h3>
                <button 
                  onClick={clearFilters}
                  className="text-[10px] font-black uppercase tracking-widest text-brand-500 hover:text-brand-600"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-8">
                {/* Search */}
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 block mb-3">Keyword</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="text" 
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="e.g. BMW"
                      className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 font-bold text-sm shadow-sm"
                    />
                  </div>
                </div>

                {/* Brands */}
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 block mb-3">Manufacturer</label>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                    {['All Brands', ...brands].map((brand) => (
                      <button
                        key={brand}
                        onClick={() => setSelectedBrand(brand)}
                        className={`w-full text-left px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                          selectedBrand === brand 
                            ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20' 
                            : 'text-slate-600 hover:bg-white border border-transparent hover:border-slate-200'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <div className="flex justify-between items-end mb-3">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Budget</label>
                    <span className="text-sm font-bold text-brand-500">Up to ₹{(priceRange / 100000).toFixed(0)}L</span>
                  </div>
                  <input 
                    type="range" 
                    min="500000" 
                    max="10000000" 
                    step="500000"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-brand-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Transmission */}
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 block mb-3">Transmission</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['All', ...transmissionTypes].map((type) => (
                      <button
                        key={type}
                        onClick={() => setSelectedTransmission(type)}
                        className={`py-2 rounded-lg text-xs font-black uppercase tracking-widest border-2 transition-all ${
                          selectedTransmission === type 
                            ? 'border-brand-500 bg-brand-50 text-brand-600' 
                            : 'border-slate-200 text-slate-400 hover:border-slate-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fuel */}
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 block mb-3">Fuel Strategy</label>
                  <div className="flex flex-wrap gap-2">
                    {['All', ...fuelTypes].map((type) => (
                      <button
                        key={type}
                        onClick={() => setSelectedFuel(type)}
                        className={`px-3 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest border transition-all ${
                          selectedFuel === type 
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xl' 
                            : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Grid Content */}
          <div className="lg:col-span-9">
            {filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredCars.map((car) => (
                    <motion.div
                      key={car.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                    >
                      <CarCard car={car} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="py-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <X className="text-slate-300" size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">No cars matched your criteria</h3>
                <p className="text-slate-500 mb-8 font-medium">Try adjusting your filters or search terms.</p>
                <button 
                  onClick={clearFilters}
                  className="px-8 py-3 bg-brand-500 text-white rounded-xl font-bold hover:shadow-lg transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Overlay */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] lg:hidden"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-x-0 bottom-0 bg-white rounded-t-[3rem] p-8 z-[101] lg:hidden max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-display font-bold text-slate-900">Filters</h3>
                <button onClick={() => setShowFilters(false)} className="p-2 bg-slate-100 rounded-full">
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-8">
                {/* Search */}
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 block mb-3">Search</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="text" 
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search cars..."
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-brand-500 font-bold"
                    />
                  </div>
                </div>

                {/* Brands Scroll */}
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 block mb-3">Brand</label>
                  <div className="flex gap-2 overflow-x-auto pb-2 -mx-8 px-8 no-scrollbar">
                    {['All Brands', ...brands].map((brand) => (
                      <button
                        key={brand}
                        onClick={() => setSelectedBrand(brand)}
                        className={`whitespace-nowrap px-6 py-3 rounded-xl text-sm font-bold border transition-all ${
                          selectedBrand === brand 
                            ? 'bg-brand-500 text-white border-brand-500 shadow-lg' 
                            : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <div className="flex justify-between items-end mb-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Budget</label>
                    <span className="text-lg font-display font-bold text-brand-500">₹{(priceRange / 100000).toFixed(0)}L</span>
                  </div>
                  <input 
                    type="range" 
                    min="500000" 
                    max="10000000" 
                    step="500000"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-brand-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
                  />
                </div>

                <button 
                  onClick={() => setShowFilters(false)}
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl"
                >
                  Show Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
