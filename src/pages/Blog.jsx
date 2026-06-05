import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi';

const Blog = () => {
  const posts = [
    {
      title: 'The Unspoken Rules of Luxury Travel',
      excerpt: 'How to navigate the worlds most exclusive resorts with grace and style...',
      author: 'Julian Vane',
      date: 'May 12, 2026',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: '5 Hidden Gems in the Swiss Alps',
      excerpt: 'Beyond the popular ski resorts lie these untouched paradises...',
      author: 'Sarah Jenkins',
      date: 'May 08, 2026',
      image: 'https://images.unsplash.com/photo-1502901664574-1f82047461cc?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Sustainability Meets Splendor',
      excerpt: 'How the worlds leading eco-resorts are redefining high-end hospitality...',
      author: 'Marcus Thorne',
      date: 'April 28, 2026',
      image: 'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] via-white to-[var(--color-royal-purple)] mb-6 uppercase tracking-tighter"
          >
            Travel Journal
          </motion.h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">Stories, insights, and inspiration for the modern explorer.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-64 rounded-[2rem] overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  alt={post.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 uppercase tracking-widest font-bold">
                <span className="flex items-center gap-1"><FiCalendar className="text-[var(--color-neon-cyan)]" /> {post.date}</span>
                <span className="flex items-center gap-1"><FiUser className="text-[var(--color-royal-purple)]" /> {post.author}</span>
              </div>
              <h3 className="text-2xl font-black text-white mb-4 group-hover:text-[var(--color-neon-cyan)] transition-colors uppercase tracking-tighter">{post.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{post.excerpt}</p>
              <button className="flex items-center gap-2 text-[var(--color-neon-cyan)] font-black text-xs uppercase tracking-[0.2em]">
                Read Article <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
