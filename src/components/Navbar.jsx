import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { logoutUser } from '../services/authService';
import { toast } from 'react-toastify';
import { FiMenu, FiX, FiUser, FiLogOut, FiHeart, FiMap, FiChevronDown, FiBriefcase } from 'react-icons/fi';

const Navbar = () => {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close profile menu when clicking outside
  useEffect(() => {
    const closeMenu = () => setIsProfileMenuOpen(false);
    if (isProfileMenuOpen) window.addEventListener('click', closeMenu);
    return () => window.removeEventListener('click', closeMenu);
  }, [isProfileMenuOpen]);

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Packages', path: '/packages' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[var(--color-primary-blue)]/80 backdrop-blur-xl shadow-2xl py-3 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div 
              whileHover={{ rotate: 180, scale: 1.1 }} 
              transition={{ duration: 0.5, type: 'spring' }}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)] flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]"
            >
              <span className="text-white font-black text-xl tracking-tighter">SK</span>
            </motion.div>
            <motion.span 
              initial={{ backgroundPosition: '0% 50%' }}
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{ backgroundSize: '200% 200%' }}
              className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] via-white to-[var(--color-royal-purple)] ml-1 uppercase"
            >
              ESCAPES
            </motion.span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all relative group ${location.pathname === link.path ? 'text-[var(--color-neon-cyan)]' : 'text-gray-300 hover:text-white'}`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div layoutId="nav-glow" className="absolute inset-0 bg-[var(--color-neon-cyan)]/10 rounded-full blur-md -z-10" />
                )}
                <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[var(--color-neon-cyan)] rounded-full transition-transform duration-300 ${location.pathname === link.path ? 'scale-100' : 'scale-0'}`} />
              </Link>
            ))}
            
            <div className="h-6 w-px bg-white/10 mx-4" />

            {currentUser ? (
              <div className="relative ml-2" onClick={(e) => e.stopPropagation()}>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className={`flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full border transition-all ${isProfileMenuOpen ? 'bg-white/15 border-[var(--color-neon-cyan)]' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] flex items-center justify-center text-white font-bold text-xs uppercase overflow-hidden">
                    {userProfile?.profileImage || currentUser?.photoURL ? (
                      <img src={userProfile?.profileImage || currentUser?.photoURL} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      userProfile?.name?.charAt(0) || 'U'
                    )}
                  </div>
                  <span className="text-sm font-bold text-white truncate max-w-[100px]">{userProfile?.name || 'Explorer'}</span>
                  <FiChevronDown className={`transition-transform duration-300 ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
                </motion.button>
                
                <AnimatePresence>
                  {isProfileMenuOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-56 bg-[var(--color-primary-blue)]/90 backdrop-blur-2xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/5">
                        <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Account</p>
                      </div>
                      <Link to={userProfile?.isAdmin ? '/admin' : '/dashboard'} className="flex items-center gap-3 px-4 py-3 hover:bg-white/10 text-sm font-medium transition-colors">
                        <FiBriefcase className="text-[var(--color-neon-cyan)]" />
                        {userProfile?.isAdmin ? 'Admin Console' : 'My Dashboard'}
                      </Link>
                      <Link to="/profile" className="flex items-center gap-3 px-4 py-3 hover:bg-white/10 text-sm font-medium transition-colors">
                        <FiUser className="text-[var(--color-neon-cyan)]" />
                        My Profile
                      </Link>
                      <Link to="/wishlist" className="flex items-center gap-3 px-4 py-3 hover:bg-white/10 text-sm font-medium transition-colors">
                        <FiHeart className="text-[var(--color-rose-pink)]" />
                        Wishlist
                      </Link>
                      <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-500/10 text-sm font-medium text-red-400 transition-colors">
                        <FiLogOut />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="ml-4 bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] px-8 py-2.5 rounded-full font-bold text-sm hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all active:scale-95"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <motion.button 
            whileTap={{ scale: 0.9 }}
            className="md:hidden w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl text-white" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[var(--color-primary-blue)]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className={`block px-4 py-3 rounded-xl text-base font-bold transition-all ${location.pathname === link.path ? 'bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)]' : 'text-gray-300'}`} 
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-white/10 my-4" />
              {currentUser ? (
                <>
                  <Link to={userProfile?.isAdmin ? '/admin' : '/dashboard'} className="block px-4 py-3 rounded-xl text-base font-bold text-white bg-white/5" onClick={() => setIsMobileMenuOpen(false)}>
                    Dashboard
                  </Link>
                  <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="block w-full text-left px-4 py-3 rounded-xl text-base font-bold text-red-400 bg-red-500/5 mt-2">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="block px-4 py-3 rounded-xl text-base font-bold text-center bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] text-white" onClick={() => setIsMobileMenuOpen(false)}>
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
