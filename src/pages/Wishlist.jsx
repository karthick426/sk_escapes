import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiHeart, FiArrowRight, FiMapPin } from 'react-icons/fi';

const Wishlist = () => {
  const { userProfile } = useAuth();
  const wishlist = userProfile?.wishlist || [];

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)] mb-4 uppercase tracking-tighter drop-shadow-lg">
            Your Wishlist
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto font-medium text-lg">
            Curated dreams waiting to become reality.
          </p>
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlist.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative h-96 rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 hover:border-[var(--color-neon-cyan)]/50 transition-colors"
              >
                <img 
                  src={item.image || `https://loremflickr.com/800/600/${encodeURIComponent(item.destination || 'luxury')},resort?lock=${index}`} 
                  alt={item.destination}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent"></div>
                
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-[var(--color-rose-pink)] border border-white/10 hover:bg-[var(--color-rose-pink)] hover:text-white transition-colors cursor-pointer z-10">
                  <FiHeart className="fill-current" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-8 pointer-events-none">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-[10px] text-[var(--color-neon-cyan)] uppercase tracking-widest font-black mb-1">{item.package || 'Premium Package'}</p>
                    <div className="flex items-center gap-2 mb-4">
                      <FiMapPin className="text-white text-2xl" />
                      <h3 className="text-3xl font-black text-white uppercase tracking-tighter">{item.destination}</h3>
                    </div>
                    
                    <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 pointer-events-auto">
                      <p className="text-white font-bold">{item.price || 'Contact for pricing'}</p>
                      <Link 
                        to="/booking" 
                        state={item}
                        className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full backdrop-blur-md border border-white/20 font-bold uppercase tracking-widest text-xs transition-colors flex items-center gap-2"
                      >
                        Book <FiArrowRight />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center py-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] shadow-2xl"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] rounded-[2rem] flex items-center justify-center text-4xl text-white mx-auto mb-8 shadow-xl">
              <FiHeart />
            </div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">Your wishlist is empty</h2>
            <p className="text-gray-400 font-medium mb-10 max-w-md mx-auto">
              You haven't saved any luxury destinations yet. Explore our curated packages to find your next escape.
            </p>
            <Link 
              to="/packages" 
              className="inline-block px-10 py-4 bg-white text-black font-black uppercase tracking-widest text-sm rounded-2xl hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              Explore Packages
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
