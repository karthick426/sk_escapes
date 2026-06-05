import React from 'react';
import { motion } from 'framer-motion';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-10 md:p-16 shadow-2xl"
        >
          <h1 className="text-4xl md:text-5xl font-black text-white mb-8 uppercase tracking-tighter">Privacy Policy</h1>
          <p className="text-gray-400 mb-12 font-bold uppercase tracking-widest text-[10px]">Last Updated: May 14, 2026</p>
          
          <div className="space-y-12 text-gray-300 leading-relaxed text-lg">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">1. Information We Collect</h2>
              <p>We collect information you provide directly to us, such as when you create an account, book a trip, or contact our support team. This may include your name, email address, phone number, and payment information.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">2. How We Use Your Information</h2>
              <p>We use the information we collect to provide, maintain, and improve our services, to process your transactions, and to communicate with you about your bookings and promotional offers.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">3. Sharing of Information</h2>
              <p>We do not share your personal information with third parties except as necessary to provide our services (e.g., sharing details with hotels or airlines) or as required by law.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">4. Data Security</h2>
              <p>We use reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 uppercase tracking-tighter">5. Cookies</h2>
              <p>We use cookies and similar technologies to track your preferences and activities on our website to provide a more personalized experience.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;
