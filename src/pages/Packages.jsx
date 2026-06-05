import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiClock, FiStar, FiCheck, FiMapPin, FiX, FiInfo, FiChevronRight, FiChevronLeft, FiFilter } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getPackages, seedPackages } from '../services/dbService';

const SkeletonCard = () => (
  <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden animate-pulse">
    <div className="h-64 bg-white/5"></div>
    <div className="p-6 space-y-4">
      <div className="flex justify-between">
        <div className="h-6 bg-white/5 rounded w-1/2"></div>
        <div className="h-6 bg-white/5 rounded w-1/4"></div>
      </div>
      <div className="h-4 bg-white/5 rounded w-1/3"></div>
      <div className="space-y-2">
        <div className="h-4 bg-white/5 rounded w-full"></div>
        <div className="h-4 bg-white/5 rounded w-full"></div>
      </div>
      <div className="h-12 bg-white/5 rounded w-full pt-4"></div>
    </div>
  </div>
);

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [filteredPackages, setFilteredPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'International', 'Domestic', 'Honeymoon', 'Adventure', 'Family'];

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        let data = await getPackages();
        // Always seed if there's a major update to the package list
        if (data.length < 10) {
          await seedPackages();
          data = await getPackages();
        }
        setPackages(data);
        setFilteredPackages(data);
      } catch (error) {
        console.error("Error fetching packages:", error);
        toast.error("Firebase connection error. Showing demo packages.");
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  useEffect(() => {
    if (activeFilter === 'All') {
      setFilteredPackages(packages);
    } else {
      setFilteredPackages(packages.filter(pkg => pkg.packageType === activeFilter));
    }
  }, [activeFilter, packages]);

  const openDetails = (pkg) => {
    setSelectedPkg(pkg);
    setActiveImageIndex(0);
  };

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] via-white to-[var(--color-royal-purple)] mb-4 uppercase tracking-tighter"
          >
            World-Class Tours
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg font-medium"
          >
            Explore our curated selection of international and domestic luxury packages.
          </motion.p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all border ${
                activeFilter === cat 
                  ? 'bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] text-white border-transparent shadow-[0_0_20px_rgba(6,182,212,0.4)]' 
                  : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
          ) : filteredPackages.length === 0 ? (
            <div className="col-span-full py-20 text-center">
              <p className="text-gray-500 text-xl font-bold italic">No packages found for this category.</p>
            </div>
          ) : (
            filteredPackages.map((pkg, index) => (
              <motion.div 
                key={pkg.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden group hover:border-[var(--color-neon-cyan)]/50 transition-all duration-500 shadow-2xl flex flex-col h-full"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={pkg.image} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-xs text-white border border-white/10 font-bold">
                    <FiStar className="text-[var(--color-luxury-gold)] fill-[var(--color-luxury-gold)]" />
                    <span>{pkg.rating || 4.8}</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-black rounded-full border border-white/20 uppercase tracking-widest">
                      {pkg.packageType}
                    </span>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <div className="mb-4">
                    <h3 className="text-xl font-black text-white leading-tight mb-1 group-hover:text-[var(--color-neon-cyan)] transition-colors">{pkg.title}</h3>
                    <p className="text-gray-400 text-xs flex items-center gap-1 font-bold uppercase tracking-wider">
                      <FiMapPin className="text-[var(--color-neon-cyan)]" /> {pkg.destination}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-gray-400 text-xs mb-8 font-bold">
                    <FiClock className="text-[var(--color-royal-purple)]" />
                    <span>{pkg.duration}</span>
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-black text-[var(--color-emerald)]">₹{parseInt(pkg.price).toLocaleString('en-IN')}</p>
                      <p className="text-gray-500 text-[9px] uppercase font-black tracking-widest">Starting Price</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => openDetails(pkg)}
                        className="w-10 h-10 rounded-xl bg-white/5 text-white flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all"
                      >
                        <FiInfo />
                      </button>
                      <Link 
                        to="/booking"
                        state={{
                          destination: pkg.destination,
                          packageTitle: pkg.title,
                          packageType: pkg.packageType,
                          price: pkg.price
                        }}
                        className="px-5 py-2.5 rounded-xl font-black text-[10px] uppercase bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] text-white hover:scale-105 transition-all shadow-lg"
                      >
                        Book
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Package Detail Modal */}
      <AnimatePresence>
        {selectedPkg && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedPkg(null)} className="absolute inset-0 bg-black/95 backdrop-blur-md" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="relative w-full max-w-5xl bg-[var(--color-primary-blue)] rounded-[3rem] border border-white/10 shadow-[0_40px_80px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="flex flex-col lg:flex-row h-full max-h-[90vh]">
                <div className="lg:w-1/2 relative group h-72 lg:h-auto">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={activeImageIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      src={selectedPkg.images ? selectedPkg.images[activeImageIndex] : selectedPkg.image}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  
                  {selectedPkg.images && selectedPkg.images.length > 1 && (
                    <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setActiveImageIndex(prev => (prev === 0 ? selectedPkg.images.length - 1 : prev - 1))} className="w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-[var(--color-neon-cyan)] hover:text-black transition-all"><FiChevronLeft /></button>
                      <button onClick={() => setActiveImageIndex(prev => (prev === selectedPkg.images.length - 1 ? 0 : prev + 1))} className="w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-[var(--color-neon-cyan)] hover:text-black transition-all"><FiChevronRight /></button>
                    </div>
                  )}
                </div>

                <div className="lg:w-1/2 p-8 md:p-12 flex flex-col overflow-y-auto custom-scrollbar bg-gradient-to-br from-[var(--color-primary-blue)] to-black/20">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="px-3 py-1 bg-[var(--color-neon-cyan)]/20 text-[var(--color-neon-cyan)] text-[10px] font-black rounded-full uppercase tracking-widest mb-4 inline-block">{selectedPkg.packageType}</span>
                      <h2 className="text-3xl md:text-4xl font-black text-white leading-tight uppercase tracking-tighter">{selectedPkg.title}</h2>
                    </div>
                    <button onClick={() => setSelectedPkg(null)} className="w-10 h-10 rounded-xl bg-white/5 text-white flex items-center justify-center hover:bg-white/10 transition-colors border border-white/10"><FiX /></button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3">The Experience</h4>
                      <p className="text-gray-300 leading-relaxed font-medium">{selectedPkg.description}</p>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3">Package Highlights</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {selectedPkg.facilities.map((f, i) => (
                          <div key={i} className="flex items-center gap-3 text-sm text-gray-400 font-bold bg-white/5 p-3 rounded-xl border border-white/5">
                            <FiCheck className="text-[var(--color-emerald)]" /> {f}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <p className="text-3xl font-black text-white">₹{parseInt(selectedPkg.price).toLocaleString('en-IN')}</p>
                      <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Premium Price</p>
                    </div>
                    <Link 
                      to="/booking"
                      state={{ destination: selectedPkg.destination, packageTitle: selectedPkg.title, packageType: selectedPkg.packageType, price: selectedPkg.price }}
                      className="px-10 py-4 rounded-2xl font-black text-xs uppercase bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] text-white hover:scale-105 transition-all shadow-xl"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Packages;
