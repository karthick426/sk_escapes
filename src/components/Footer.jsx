import React from 'react';
import { Link } from 'react-router-dom';
import { FiMap, FiInstagram, FiTwitter, FiFacebook, FiYoutube } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-[#0b101e] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)] flex items-center justify-center">
                <span className="text-white font-black text-sm tracking-tighter">SK</span>
              </div>
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)] uppercase">
                ESCAPES
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Experience the world in ultimate luxury. We curate premium travel experiences that transform ordinary vacations into extraordinary memories.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[var(--color-royal-purple)] hover:text-white transition-all"><FiInstagram /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[var(--color-neon-cyan)] hover:text-white transition-all"><FiTwitter /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#1877F2] hover:text-white transition-all"><FiFacebook /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#FF0000] hover:text-white transition-all"><FiYoutube /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors text-sm">About Us</Link></li>
              <li><Link to="/destinations" className="text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors text-sm">Top Destinations</Link></li>
              <li><Link to="/packages" className="text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors text-sm">Luxury Packages</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors text-sm">Travel Blog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/contact" className="text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors text-sm">Contact Us</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors text-sm">FAQs</Link></li>
              <li><Link to="/terms" className="text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors text-sm">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors text-sm">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe for premium offers and travel inspiration.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[var(--color-neon-cyan)]"
              />
              <button type="submit" className="bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] px-4 py-2 rounded-r-lg text-white font-medium hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </form>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} SK Escapes. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <span className="text-gray-500 text-sm">Designed with Antigravity</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
