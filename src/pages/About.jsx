import React from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiAward, FiUsers, FiGlobe } from 'react-icons/fi';

const About = () => {
  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] via-white to-[var(--color-royal-purple)] mb-6 uppercase tracking-tighter"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-3xl mx-auto text-xl font-medium leading-relaxed"
          >
            SK Escapes was founded on a single premise: travel should be transformative, not just transactional. We curate experiences that linger in the soul.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)] rounded-[3rem] blur-2xl opacity-20"></div>
            <img 
              src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              className="relative rounded-[2.5rem] shadow-2xl border border-white/10 w-full h-[500px] object-cover"
              alt="Luxury Travel"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter">REDEFINING THE JOURNEY</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              We started in 2024 as a small group of explorers who felt the luxury travel market was becoming generic. We wanted to bring back the "WOW" factor.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                <FiAward className="text-3xl text-[var(--color-luxury-gold)] mb-4" />
                <h4 className="text-white font-bold mb-2">Excellence</h4>
                <p className="text-gray-500 text-sm">Winner of Global Travel Awards 2025.</p>
              </div>
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                <FiGlobe className="text-3xl text-[var(--color-neon-cyan)] mb-4" />
                <h4 className="text-white font-bold mb-2">Global Network</h4>
                <p className="text-gray-500 text-sm">Direct partnerships with 500+ luxury resorts.</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { label: 'Happy Explorers', val: '50K+' },
            { label: 'Destinations', val: '120+' },
            { label: 'Expert Guides', val: '250+' },
            { label: 'Awards Won', val: '15+' }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="text-center p-10 rounded-[2rem] bg-white/5 border border-white/10"
            >
              <h3 className="text-4xl font-black text-[var(--color-neon-cyan)] mb-2">{stat.val}</h3>
              <p className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
