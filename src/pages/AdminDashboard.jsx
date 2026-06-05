import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getPackages, updatePackagePrice, getAllBookings } from '../services/dbService';
import { toast } from 'react-toastify';
import { FiEdit2, FiSave, FiX, FiBriefcase, FiMapPin, FiUsers, FiDollarSign, FiEye, FiInfo } from 'react-icons/fi';

const AdminDashboard = () => {
  const [packages, setPackages] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [activeTab, setActiveTab] = useState('packages');
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [pkgsData, bookingsData] = await Promise.all([
        getPackages(),
        getAllBookings()
      ]);
      setPackages(pkgsData);
      setBookings(bookingsData);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (pkg) => {
    setEditingId(pkg.id);
    setEditPrice(pkg.price);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditPrice('');
  };

  const handleSavePrice = async (packageId) => {
    try {
      await updatePackagePrice(packageId, editPrice);
      toast.success('Package price updated successfully!');
      setEditingId(null);
      fetchData(); // refresh
    } catch (error) {
      toast.error('Failed to update price');
    }
  };

  const totalRevenue = bookings.reduce((sum, b) => sum + parseInt(b.amount || 0), 0);

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-24 pb-12 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[var(--color-luxury-gold)] tracking-tighter uppercase">Admin Console</h1>
            <p className="text-gray-400 mt-2 font-medium">Oversee all travel operations, revenue metrics, and visitor data.</p>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                <FiUsers />
              </div>
              <div>
                <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Total Users</p>
                <p className="text-xl font-black">{[...new Set(bookings.map(b => b.userId))].length}</p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FiDollarSign />
              </div>
              <div>
                <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Revenue</p>
                <p className="text-xl font-black text-[var(--color-emerald)]">₹{totalRevenue.toLocaleString('en-IN')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-white/10 mb-8 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <button 
            onClick={() => setActiveTab('packages')}
            className={`px-8 py-4 font-black text-sm uppercase tracking-widest transition-all relative ${activeTab === 'packages' ? 'text-[var(--color-neon-cyan)]' : 'text-gray-500 hover:text-white'}`}
          >
            Packages
            {activeTab === 'packages' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)] rounded-t-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('bookings')}
            className={`px-8 py-4 font-black text-sm uppercase tracking-widest transition-all relative ${activeTab === 'bookings' ? 'text-[var(--color-neon-cyan)]' : 'text-gray-500 hover:text-white'}`}
          >
            Recent Bookings
            {activeTab === 'bookings' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)] rounded-t-full" />}
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-24">
            <div className="w-12 h-12 border-4 border-white/10 border-t-[var(--color-neon-cyan)] rounded-full animate-spin"></div>
          </div>
        ) : activeTab === 'packages' ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black">
                <tr>
                  <th className="py-5 px-8">Package Name</th>
                  <th className="py-5 px-6">Destination</th>
                  <th className="py-5 px-6">Current Price (₹)</th>
                  <th className="py-5 px-8 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300 font-medium">
                {packages.map((pkg) => (
                  <tr key={pkg.id} className="hover:bg-white/5 transition-all group">
                    <td className="py-5 px-8 font-black text-white group-hover:text-[var(--color-neon-cyan)] transition-colors">{pkg.title}</td>
                    <td className="py-5 px-6">{pkg.destination}</td>
                    <td className="py-5 px-6 text-white">
                      {editingId === pkg.id ? (
                        <input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className="bg-black/40 border border-[var(--color-neon-cyan)] rounded-xl px-4 py-1.5 w-32 focus:outline-none shadow-inner"
                        />
                      ) : (
                        <span className="font-black text-[var(--color-emerald)]">₹{parseInt(pkg.price).toLocaleString('en-IN')}</span>
                      )}
                    </td>
                    <td className="py-5 px-8 text-right">
                      {editingId === pkg.id ? (
                        <div className="flex justify-end gap-3">
                          <button onClick={() => handleSavePrice(pkg.id)} className="w-10 h-10 rounded-xl bg-green-500/20 text-green-400 flex items-center justify-center hover:bg-green-500/40 transition-all"><FiSave /></button>
                          <button onClick={handleCancelEdit} className="w-10 h-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center hover:bg-red-500/40 transition-all"><FiX /></button>
                        </div>
                      ) : (
                        <button onClick={() => handleEditClick(pkg)} className="ml-auto w-10 h-10 rounded-xl bg-white/5 text-gray-400 flex items-center justify-center hover:bg-[var(--color-neon-cyan)] hover:text-black transition-all"><FiEdit2 /></button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black">
                <tr>
                  <th className="py-5 px-8">Date</th>
                  <th className="py-5 px-6">Customer</th>
                  <th className="py-5 px-6">Package</th>
                  <th className="py-5 px-6">Amount (₹)</th>
                  <th className="py-5 px-8 text-right">Visitors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300 font-medium">
                {bookings.length === 0 ? (
                  <tr><td colSpan="5" className="py-20 text-center text-gray-500 font-bold italic">No bookings recorded yet.</td></tr>
                ) : (
                  bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-white/5 transition-all">
                      <td className="py-5 px-8 text-xs text-gray-400">
                        <span className="font-black text-gray-300">{new Date(booking.createdAt).toLocaleDateString()}</span><br/>
                        {new Date(booking.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="py-5 px-6">
                        <p className="font-black text-white">{booking.userName}</p>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest">{booking.userEmail}</p>
                      </td>
                      <td className="py-5 px-6">
                        <p className="font-bold">{booking.destination}</p>
                        <p className="text-[10px] text-[var(--color-neon-cyan)] uppercase font-black">{booking.package}</p>
                      </td>
                      <td className="py-5 px-6 font-black text-[var(--color-emerald)]">
                        ₹{parseInt(booking.amount).toLocaleString('en-IN')}
                      </td>
                      <td className="py-5 px-8 text-right">
                        <button 
                          onClick={() => setSelectedBooking(booking)}
                          className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-black transition-all font-black text-xs uppercase"
                        >
                          <FiEye /> {booking.visitors?.length || 1} People
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </motion.div>
        )}
      </div>

      {/* Visitor Details Modal */}
      <AnimatePresence>
        {selectedBooking && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedBooking(null)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[var(--color-primary-blue)] border border-white/10 rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="p-8 border-b border-white/10 flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Visitor List</h3>
                  <p className="text-gray-400 text-sm mt-1">Details for trip to {selectedBooking.destination}</p>
                </div>
                <button onClick={() => setSelectedBooking(null)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-xl hover:bg-white/10 transition-colors"><FiX /></button>
              </div>
              <div className="p-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
                {!selectedBooking.visitors || selectedBooking.visitors.length === 0 ? (
                  <div className="bg-white/5 rounded-2xl p-6 flex items-center gap-4 border border-white/5">
                    <FiInfo className="text-[var(--color-neon-cyan)] text-2xl" />
                    <div>
                      <p className="text-white font-bold">{selectedBooking.userName}</p>
                      <p className="text-gray-400 text-xs">Primary traveler (No additional visitors)</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {selectedBooking.visitors.map((v, i) => (
                      <div key={i} className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-[var(--color-neon-cyan)]/30 transition-all">
                        <div className="flex justify-between items-center mb-4">
                          <span className="px-3 py-1 bg-[var(--color-neon-cyan)]/20 text-[var(--color-neon-cyan)] text-[10px] font-black rounded-full uppercase tracking-widest">Visitor {i+1}</span>
                          <span className="text-gray-500 text-xs font-bold">Age: {v.age}</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest mb-1">Full Name</p>
                            <p className="text-white font-black">{v.name}</p>
                          </div>
                          <div>
                            <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest mb-1">Aadhar Number</p>
                            <p className="text-[var(--color-neon-cyan)] font-mono font-bold">{v.aadhar}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="p-8 bg-black/20 flex justify-end">
                <button onClick={() => setSelectedBooking(null)} className="px-8 py-3 bg-white text-black rounded-xl font-black uppercase text-xs hover:scale-105 transition-transform">Close Details</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
