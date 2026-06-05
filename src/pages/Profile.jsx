import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile } from '../services/dbService';
import { updateUserEmail, updateUserDisplayName } from '../services/authService';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiPhone, FiEdit2, FiSave, FiX, FiShield, FiCalendar } from 'react-icons/fi';

const Profile = () => {
  const { currentUser, userProfile, refreshProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: ''
  });

  useEffect(() => {
    if (userProfile) {
      setFormData({
        name: userProfile.name || '',
        email: currentUser?.email || '',
        phoneNumber: userProfile.phoneNumber || userProfile.phone || ''
      });
    }
  }, [userProfile, currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Update Display Name in Auth if changed
      if (formData.name !== userProfile.name) {
        await updateUserDisplayName(formData.name);
      }

      // 2. Update Email in Auth if changed
      if (formData.email !== currentUser.email) {
        await updateUserEmail(formData.email);
      }

      // 3. Update Firestore Profile
      await updateUserProfile(currentUser.uid, {
        name: formData.name,
        phoneNumber: formData.phoneNumber
      });

      await refreshProfile();
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      if (error.code === 'auth/requires-recent-login') {
        toast.error('For security, please log out and log back in to change your email.');
      } else {
        toast.error(error.message || 'Failed to update profile');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-32 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* Header/Cover Section */}
          <div className="h-32 bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] relative">
            <div className="absolute -bottom-16 left-8">
              <div className="w-32 h-32 rounded-3xl bg-[var(--color-primary-blue)] p-1">
                <div className="w-full h-full rounded-[1.4rem] bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl flex items-center justify-center text-4xl font-bold text-white border border-white/10">
                  {formData.name?.charAt(0) || currentUser?.email?.charAt(0) || 'U'}
                </div>
              </div>
            </div>
            <div className="absolute top-4 right-4">
              <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-md border ${userProfile?.isAdmin ? 'bg-amber-500/20 border-amber-500 text-amber-500' : 'bg-[var(--color-neon-cyan)]/20 border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)]'}`}>
                {userProfile?.isAdmin ? 'Administrator' : 'Premium Member'}
              </span>
            </div>
          </div>

          <div className="pt-20 pb-10 px-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-3xl font-black text-white tracking-tight">
                  {userProfile?.name || 'Traveler'}
                </h1>
                <p className="text-gray-400 mt-1 flex items-center gap-2">
                  <FiMail className="text-[var(--color-neon-cyan)]" /> {currentUser?.email}
                </p>
              </div>
              
              {!isEditing ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold transition-all border border-white/10"
                >
                  <FiEdit2 /> Edit Profile
                </motion.button>
              ) : (
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsEditing(false)}
                    className="flex items-center gap-2 px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-2xl font-bold transition-all border border-red-500/20"
                  >
                    <FiX /> Cancel
                  </motion.button>
                </div>
              )}
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Profile Details */}
              <div className="md:col-span-2 space-y-6">
                <AnimatePresence mode="wait">
                  {isEditing ? (
                    <motion.form 
                      key="edit-form"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      onSubmit={handleSave} 
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-1">Full Name</label>
                        <div className="relative group">
                          <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[var(--color-neon-cyan)] transition-colors" />
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-[var(--color-neon-cyan)] transition-all"
                            placeholder="Your Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-1">Email Address</label>
                        <div className="relative group">
                          <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[var(--color-neon-cyan)] transition-colors" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-[var(--color-neon-cyan)] transition-all"
                            placeholder="Email Address"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-1">Phone Number</label>
                        <div className="relative group">
                          <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[var(--color-neon-cyan)] transition-colors" />
                          <input
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-[var(--color-neon-cyan)] transition-all"
                            placeholder="+1 234 567 890"
                          />
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] py-4 rounded-2xl font-black text-lg shadow-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <FiSave /> Save Changes
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="view-details"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-8"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Display Name</p>
                          <p className="text-white font-bold text-lg">{userProfile?.name || 'Not set'}</p>
                        </div>
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Account Email</p>
                          <p className="text-white font-bold text-lg">{currentUser?.email}</p>
                        </div>
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Phone Number</p>
                          <p className="text-white font-bold text-lg">{userProfile?.phoneNumber || userProfile?.phone || 'Not provided'}</p>
                        </div>
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                          <p className="text-xs font-bold text-gray-500 uppercase mb-2">Member Since</p>
                          <p className="text-white font-bold text-lg">
                            {userProfile?.createdAt ? new Date(userProfile.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Recently Joined'}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-white/5 to-white/0 p-6 rounded-3xl border border-white/10">
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <FiShield className="text-[var(--color-emerald)]" /> Account Security
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">
                    Your account is protected with enterprise-grade encryption.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-black/20 rounded-xl">
                      <span className="text-xs text-gray-500">Email Verified</span>
                      <span className="text-xs text-[var(--color-emerald)] font-bold">YES</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-black/20 rounded-xl">
                      <span className="text-xs text-gray-500">2FA Status</span>
                      <span className="text-xs text-gray-500 font-bold">DISABLED</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <FiCalendar className="text-[var(--color-rose-pink)]" /> Activity
                  </h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-[var(--color-neon-cyan)] mt-1.5" />
                      <div>
                        <p className="text-sm text-white font-medium">Last Login</p>
                        <p className="text-xs text-gray-500">{new Date().toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
