import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiMapPin, FiCalendar, FiUser } from 'react-icons/fi';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!targetDate) return;
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const difference = target - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="flex gap-2 sm:gap-4 mt-2">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <div className="bg-black/40 backdrop-blur-md rounded-lg p-2 min-w-[3rem] text-center border border-[var(--color-neon-cyan)]/30">
            <span className="text-[var(--color-neon-cyan)] font-mono font-black text-lg sm:text-xl">
              {value.toString().padStart(2, '0')}
            </span>
          </div>
          <span className="text-[8px] sm:text-[10px] text-gray-400 uppercase tracking-widest mt-1">{unit}</span>
        </div>
      ))}
    </div>
  );
};

const BoardingPass = ({ trip }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="relative flex flex-col md:flex-row bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-[2rem] overflow-hidden shadow-2xl group"
    >
      {/* Main Ticket Area */}
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-between relative border-b md:border-b-0 md:border-r border-white/20 border-dashed">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-neon-cyan)]/20 blur-[50px] -z-10 group-hover:bg-[var(--color-royal-purple)]/30 transition-colors duration-700"></div>
        
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-[10px] text-[var(--color-neon-cyan)] uppercase tracking-widest font-black mb-1">Destination</p>
            <h3 className="text-3xl font-black text-white uppercase tracking-tighter">{trip.destination}</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[var(--color-neon-cyan)]">
            <FiMapPin />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">Package</p>
            <p className="text-white font-bold">{trip.package}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">Date</p>
            <div className="flex items-center gap-2 text-white font-bold">
              <FiCalendar className="text-[var(--color-neon-cyan)]" />
              {trip.date ? new Date(trip.date).toLocaleDateString() : 'TBD'}
            </div>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">Passengers</p>
            <div className="flex items-center gap-2 text-white font-bold">
              <FiUser className="text-[var(--color-neon-cyan)]" />
              {trip.visitorsCount || 1}
            </div>
          </div>
          <div>
             <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">Status</p>
             <p className="text-[var(--color-emerald)] font-bold">{trip.status}</p>
          </div>
        </div>

        {trip.status !== 'Completed' && (
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-2 flex items-center gap-1">
              <FiClock /> Time Until Escape
            </p>
            <CountdownTimer targetDate={trip.date} />
          </div>
        )}
      </div>

      {/* Stub Area */}
      <div className="w-full md:w-48 bg-black/40 p-6 md:p-8 flex flex-col justify-center items-center text-center relative">
        {/* Cutouts */}
        <div className="hidden md:block w-8 h-8 rounded-full bg-[var(--color-primary-blue)] absolute -left-4 top-1/2 -translate-y-1/2 border-r border-white/20"></div>
        <div className="md:hidden w-8 h-8 rounded-full bg-[var(--color-primary-blue)] absolute -top-4 left-1/2 -translate-x-1/2 border-b border-white/20"></div>

        <div className="mb-4">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">Booking ID</p>
          <p className="text-white font-mono font-bold text-xs">{trip.id}</p>
        </div>
        
        {/* Fake Barcode */}
        <div className="w-full h-16 bg-white/80 rounded flex justify-between items-end p-1 mb-4 opacity-80 mix-blend-screen">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="bg-black" style={{ 
              width: `${Math.random() * 4 + 1}px`, 
              height: `${Math.random() * 40 + 60}%` 
            }}></div>
          ))}
        </div>

        <button className="w-full py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors text-xs font-bold uppercase tracking-widest border border-white/10">
          View Details
        </button>
      </div>
    </motion.div>
  );
};

export default BoardingPass;
