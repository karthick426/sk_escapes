import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiHelpCircle } from 'react-icons/fi';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left group"
      >
        <h3 className={`text-xl font-bold transition-colors ${isOpen ? 'text-[var(--color-neon-cyan)]' : 'text-gray-200 group-hover:text-white'}`}>
          {question}
        </h3>
        <FiChevronDown className={`text-xl transition-transform duration-500 ${isOpen ? 'rotate-180 text-[var(--color-neon-cyan)]' : 'text-gray-500'}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="text-gray-400 text-lg leading-relaxed pb-8 pr-12">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "What makes SK Escapes different from other luxury travel agencies?",
      a: "We dont just book hotels; we architect experiences. Every destination is personally vetted by our global scouts, and our direct partnerships with resorts allow us to offer exclusive amenities you won't find anywhere else."
    },
    {
      q: "Do you offer customizable travel packages?",
      a: "Absolutely. While we offer curated packages, everything can be tailored. You can modify transport, add private tours, or extend stays directly through our 'Build Your Trip' interface or by contacting our concierge."
    },
    {
      q: "What is your cancellation and refund policy?",
      a: "Given the exclusive nature of our properties, cancellation policies vary by package. Generally, full refunds are available up to 30 days before departure. Within 30 days, we work with our partners to maximize your credit for future travel."
    },
    {
      q: "Is travel insurance included in the packages?",
      a: "We offer premium travel insurance as an add-on during the checkout process. We highly recommend it to cover unforeseen circumstances and provide peace of mind during your elite journey."
    },
    {
      q: "How do I reach the concierge team while traveling?",
      a: "All SK Escapes travelers receive access to a 24/7 dedicated WhatsApp line and emergency phone number. Whether you need a last-minute dinner reservation or a flight change, we're always available."
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)] rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6"
          >
            <FiHelpCircle />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] via-white to-[var(--color-royal-purple)] mb-6 uppercase tracking-tighter"
          >
            FAQS
          </motion.h1>
          <p className="text-gray-400 text-xl font-medium">Clear answers for discerning travelers.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl"
        >
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.q} answer={faq.a} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default FAQ;
