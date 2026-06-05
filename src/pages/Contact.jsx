import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thank you! Our concierge team will reach out shortly.");
    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] via-white to-[var(--color-royal-purple)] mb-6 uppercase tracking-tighter"
          >
            Get In Touch
          </motion.h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-medium">Ready to plan your next masterpiece? Our consultants are standing by.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: <FiMail />, title: 'Email Us', info: 'concierge@skescapes.com', label: '24/7 Response' },
                { icon: <FiPhone />, title: 'Call Us', info: '+1 (800) SKY-LUXE', label: 'Direct Line' },
                { icon: <FiMapPin />, title: 'Headquarters', info: '7th Avenue, New York', label: 'By Appointment Only' },
              ].map((item, i) => (
                <div key={i} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 group hover:border-[var(--color-neon-cyan)]/50 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)] flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="text-gray-500 text-[10px] uppercase tracking-widest font-black mb-1">{item.label}</h4>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.info}</p>
                </div>
              ))}
            </div>

            <div className="p-10 rounded-[3rem] bg-gradient-to-br from-[var(--color-royal-purple)]/20 to-[var(--color-neon-cyan)]/20 border border-white/10 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">GLOBAL SUPPORT</h3>
                <p className="text-gray-300 leading-relaxed">
                  Our network spans over 120 countries. Wherever you are in the world, SK Escapes is only a click away.
                </p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-neon-cyan)] blur-[100px] opacity-20"></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 uppercase tracking-widest font-black ml-4">Full Name</label>
                  <input type="text" required className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[var(--color-neon-cyan)] outline-none transition-all shadow-inner" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 uppercase tracking-widest font-black ml-4">Email Address</label>
                  <input type="email" required className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[var(--color-neon-cyan)] outline-none transition-all shadow-inner" placeholder="john@luxury.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-black ml-4">Subject</label>
                <select className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[var(--color-neon-cyan)] outline-none transition-all shadow-inner appearance-none">
                  <option className="bg-gray-900">Custom Trip Inquiry</option>
                  <option className="bg-gray-900">Partner with Us</option>
                  <option className="bg-gray-900">Corporate Travel</option>
                  <option className="bg-gray-900">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-black ml-4">Your Message</label>
                <textarea rows="5" required className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[var(--color-neon-cyan)] outline-none transition-all shadow-inner resize-none" placeholder="Tell us about your dream journey..."></textarea>
              </div>
              <button type="submit" className="w-full py-5 rounded-2xl bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] text-white font-black uppercase tracking-widest text-sm hover:scale-[1.02] transition-all shadow-[0_10px_30px_rgba(6,182,212,0.3)] flex items-center justify-center gap-3">
                Send Inquiry <FiSend />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
