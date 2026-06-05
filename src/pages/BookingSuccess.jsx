import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FiCheckCircle, FiBriefcase } from 'react-icons/fi';

const BookingSuccess = () => {
  const location = useLocation();
  const { transactionId } = location.state || { transactionId: 'TXN-' + Math.floor(Math.random() * 1000000) };

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-32 pb-12 px-4 flex justify-center">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/5 backdrop-blur-xl border border-[var(--color-emerald)]/30 rounded-3xl p-10 text-center max-w-lg w-full shadow-[0_0_40px_rgba(16,185,129,0.2)]"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          <FiCheckCircle className="text-8xl text-[var(--color-emerald)] mx-auto mb-6" />
        </motion.div>
        
        <h1 className="text-3xl font-bold text-white mb-2">Payment Successful!</h1>
        <p className="text-gray-400 mb-6">Your premium travel package has been confirmed.</p>
        
        <div className="bg-black/30 rounded-xl p-4 mb-8 border border-white/5">
          <p className="text-sm text-gray-500 mb-1">Transaction ID</p>
          <p className="font-mono text-[var(--color-neon-cyan)]">{transactionId}</p>
        </div>

        <div className="flex flex-col gap-4">
          <Link to="/dashboard" className="w-full bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] py-3 rounded-xl font-bold text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            <FiBriefcase /> View My Dashboard
          </Link>
          <Link to="/" className="w-full bg-white/5 border border-white/10 py-3 rounded-xl font-bold text-white hover:bg-white/10 transition-colors">
            Return Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default BookingSuccess;
