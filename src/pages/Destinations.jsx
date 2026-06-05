import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import DestinationGlobe from '../components/DestinationGlobe';

const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchQuery, setSearchQuery] = useState('Maldives');
  const [selectedDest, setSelectedDest] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchQuery(searchTerm.trim());
      setSelectedDest(null);
    }
  };

  const handleGlobeSelect = (loc) => {
    setSearchQuery(loc.name);
    setSelectedDest(loc);
    setSearchTerm('');
    // Scroll down to the grid
    window.scrollTo({ top: window.innerHeight * 0.8, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)]">
      {/* 3D Interactive Globe Section */}
      <section className="relative h-[80vh] w-full flex flex-col pt-24 border-b border-white/5">
        <div className="absolute inset-0 z-0 top-24">
          <DestinationGlobe onSelectDestination={handleGlobeSelect} />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-7xl mx-auto pointer-events-none mt-10">
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)] mb-4 drop-shadow-lg uppercase tracking-tighter">
            Global Collection
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg font-medium drop-shadow-md">
            Spin the globe and discover breathtaking beauty, or search for your dream escape below.
          </p>
        </div>

        {/* Floating selected card */}
        <AnimatePresence>
          {selectedDest && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 bg-black/60 backdrop-blur-xl border border-[var(--color-neon-cyan)]/30 p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-6 min-w-[350px]"
            >
              <div>
                <p className="text-[10px] text-[var(--color-neon-cyan)] uppercase tracking-widest font-black mb-1">Selected Region</p>
                <h3 className="text-3xl font-black text-white uppercase tracking-tighter">{selectedDest.name}</h3>
                <p className="text-sm text-gray-400 mt-1 font-bold">Packages from {selectedDest.price}</p>
              </div>
              <Link 
                to="/packages" 
                className="ml-auto w-12 h-12 rounded-full bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] flex items-center justify-center text-white hover:scale-110 transition-transform shadow-[0_0_15px_rgba(6,182,212,0.4)]"
              >
                <FiArrowRight className="text-xl" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Standard Search & Grid Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 bg-[var(--color-primary-blue)]">
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-16 flex items-center bg-white/5 rounded-full px-6 py-4 border border-white/10 focus-within:border-[var(--color-neon-cyan)] transition-colors shadow-lg">
          <FiSearch className="text-[var(--color-neon-cyan)] text-xl mr-3" />
          <input 
            type="text" 
            placeholder="Search for a city, country, or landmark..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-white focus:outline-none text-lg"
          />
          <button type="submit" className="ml-4 bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] px-6 py-2 rounded-full font-bold text-white hover:opacity-90 transition-opacity uppercase tracking-wider text-sm">
            Search
          </button>
        </form>

        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">
            Discovering: <span className="text-[var(--color-neon-cyan)]">{searchQuery}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <motion.div 
              key={num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: num * 0.1 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden group h-80 relative shadow-2xl"
            >
              <img 
                src={`https://loremflickr.com/800/600/${encodeURIComponent(searchQuery)},luxury?lock=${num}`} 
                alt={`${searchQuery} view ${num}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <FiMapPin className="text-[var(--color-neon-cyan)] text-xl" />
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{searchQuery}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Destinations;
