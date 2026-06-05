import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiGlobe, FiShield, FiTrendingUp, FiMapPin, FiArrowRight, FiCheckCircle, FiX } from 'react-icons/fi';
import EarthCanvas from '../components/EarthCanvas';

const LandingPage = () => {
  const navigate = useNavigate();
  const [confirmPkg, setConfirmPkg] = useState(null);
  
  // Parallax Setup
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '80%']);
  const orbsY = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  const handleTrendingClick = (pkg) => {
    setConfirmPkg(pkg);
  };

  const proceedToBooking = () => {
    navigate('/booking', { 
      state: { 
        destination: confirmPkg.place,
        packageTitle: confirmPkg.title,
        packageType: confirmPkg.type,
        price: confirmPkg.price
      } 
    });
    setConfirmPkg(null);
  };

  const trendingPackages = [
    { 
      img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80", 
      place: "Bali, Indonesia", 
      title: "Bali Romantic Escape",
      type: "International", 
      price: "89999"
    },
    { 
      img: "https://images.unsplash.com/photo-1566833925222-6322085746ed?auto=format&fit=crop&w=800&q=80", 
      place: "Kashmir, India", 
      title: "Kashmir Paradise",
      type: "Domestic", 
      price: "34999" 
    },
    { 
      img: "https://images.unsplash.com/photo-1531366936337-7785f0f4c9c1?auto=format&fit=crop&w=800&q=80", 
      place: "Swiss Alps", 
      title: "Switzerland Luxury",
      type: "International", 
      price: "210000" 
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)]">
      {/* Hero Section */}
      <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Interactive 3D Background */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
          <EarthCanvas />
        </motion.div>

        {/* Animated Orbs */}
        <motion.div style={{ y: orbsY }} className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-neon-cyan)] rounded-full blur-[150px] opacity-20 animate-pulse"></motion.div>
        <motion.div style={{ y: orbsY }} className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--color-royal-purple)] rounded-full blur-[150px] opacity-20 animate-pulse animation-delay-2000"></motion.div>

        <motion.div style={{ y: textY }} className="relative z-10 text-center px-4 max-w-6xl mx-auto pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[var(--color-neon-cyan)] text-xs font-bold tracking-[0.2em] uppercase mb-8">
              Exclusively Curated For You
            </span>
            <h1 className="text-6xl md:text-9xl font-black text-white mb-8 tracking-tighter leading-none uppercase flex flex-col items-center">
              <motion.span 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="mb-2"
              >
                SK
              </motion.span>
              <motion.span 
                initial={{ backgroundPosition: '0% 50%' }}
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                style={{ backgroundSize: '200% 200%' }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] via-white to-[var(--color-royal-purple)] drop-shadow-[0_0_20px_rgba(6,182,212,0.6)]"
              >
                ESCAPES
              </motion.span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Luxury travel redefined. Discover breathtaking destinations with our exclusive premium tour packages.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-6 pointer-events-auto"
          >
            <Link 
              to="/packages" 
              className="group relative bg-white text-black px-12 py-5 rounded-full font-black text-lg transition-all transform hover:scale-105 overflow-hidden shadow-2xl"
            >
              <span className="relative z-10 flex items-center gap-2 uppercase tracking-tighter">
                Explore Packages <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link 
              to="/login" 
              className="text-white hover:text-[var(--color-neon-cyan)] font-black text-sm uppercase tracking-widest transition-colors flex items-center gap-2"
            >
              Start Journey <FiArrowRight className="text-xs" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"></div>
        </motion.div>
      </section>

      {/* Feature Section */}
      <section className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <FiGlobe />, title: "Global Reach", desc: "Access the most exclusive retreats across all seven continents." },
              { icon: <FiShield />, title: "Concierge Safety", desc: "Your safety is our priority with 24/7 global support." },
              { icon: <FiTrendingUp />, title: "Elite Packages", desc: "Custom-built travel experiences tailored to your lifestyle." },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-[var(--color-neon-cyan)]/30 transition-all group shadow-2xl"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)] flex items-center justify-center text-3xl text-white mb-8 group-hover:rotate-6 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-32 bg-black/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center md:text-left">
            <div>
              <h2 className="text-5xl font-black text-white tracking-tighter mb-4 uppercase">TRENDING NOW</h2>
              <p className="text-gray-500 max-w-md font-medium">Our most sought-after luxury experiences this season.</p>
            </div>
            <Link to="/packages" className="text-[var(--color-neon-cyan)] font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2 hover:opacity-80 transition-opacity">
              VIEW ALL PACKAGES <FiArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trendingPackages.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                whileHover={{ y: -15 }}
                onClick={() => handleTrendingClick(item)}
                className="group relative h-[550px] rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl"
              >
                <img src={item.img} alt={item.place} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-neon-cyan)]/20 text-[var(--color-neon-cyan)] text-[10px] font-black rounded-full border border-[var(--color-neon-cyan)]/30 uppercase tracking-widest mb-4">
                    {item.type}
                  </span>
                  <h3 className="text-4xl font-black text-white mb-3 tracking-tighter uppercase">{item.place}</h3>
                  <div className="flex items-center gap-2 text-[var(--color-neon-cyan)] font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    VIEW DETAILS <FiArrowRight />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmPkg && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setConfirmPkg(null)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-[var(--color-primary-blue)] border border-white/10 rounded-[3rem] p-10 shadow-2xl text-center"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)] text-white rounded-[2rem] flex items-center justify-center text-4xl mx-auto mb-8 shadow-xl">
                <FiCheckCircle />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">READY TO BOOK?</h3>
              <p className="text-gray-400 mb-10 font-medium">
                Would you like to proceed with the <span className="text-white font-black">{confirmPkg.title}</span>?
              </p>
              <div className="flex flex-col gap-4">
                <button 
                  onClick={proceedToBooking}
                  className="w-full py-4 rounded-2xl bg-white text-black font-black uppercase text-sm hover:scale-105 transition-all shadow-xl"
                >
                  YES, LET'S GO
                </button>
                <button 
                  onClick={() => setConfirmPkg(null)}
                  className="w-full py-4 rounded-2xl border border-white/10 text-white font-black uppercase text-xs hover:bg-white/5 transition-all"
                >
                  CANCEL
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LandingPage;
