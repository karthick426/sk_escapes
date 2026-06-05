import React from 'react';
import { motion } from 'framer-motion';

const Terms = () => {
  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-10 md:p-16 shadow-2xl"
        >
          <h1 className="text-4xl md:text-5xl font-black text-white mb-8 uppercase tracking-tighter">Terms of Service</h1>
          <p className="text-gray-400 mb-12 font-bold uppercase tracking-widest text-[10px]">Last Updated: May 14, 2026</p>
          
          <div className="space-y-12 text-gray-300 leading-relaxed text-lg">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">1. Acceptance of Terms</h2>
              <p>By accessing and using SK Escapes, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">2. Booking Policy</h2>
              <p>All bookings made through SK Escapes are subject to availability. We reserve the right to refuse service to anyone for any reason at any time. Prices for our packages are subject to change without notice.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">3. Payment & Refunds</h2>
              <p>Payments are processed securely through our partners. Refunds are handled on a case-by-case basis as detailed in the specific package documentation provided at the time of booking.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">4. User Responsibility</h2>
              <p>Users are responsible for maintaining the confidentiality of their account details and for all activities that occur under their account. SK Escapes cannot and will not be liable for any loss or damage arising from your failure to comply with this security obligation.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">5. Limitation of Liability</h2>
              <p>In no event shall SK Escapes or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on SK Escapes website.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;
