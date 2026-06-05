import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiCalendar, FiMapPin, FiBriefcase, FiNavigation, FiCheckCircle, FiLoader, FiUsers, FiPlus, FiTrash2, FiInfo } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile, createBooking } from '../services/dbService';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import '../styles/datepicker-custom.css';

const BookingFlow = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const prefilled = location.state || {};
  const { currentUser: user, userProfile, refreshProfile } = useAuth();

  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentPhase, setPaymentPhase] = useState('');
  const [bookingData, setBookingData] = useState({
    destination: prefilled.destination || '',
    date: '',
    package: prefilled.packageType || '',
    packageTitle: prefilled.packageTitle || '',
    price: prefilled.price || '$0',
    transport: '',
    visitors: [{ name: '', age: '', aadhar: '' }]
  });

  const nextStep = () => setStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleComplete = async () => {
    setIsProcessing(true);
    setPaymentPhase('Initializing Secure Gateway...');
    
    setTimeout(() => setPaymentPhase('Authorizing Payment...'), 1200);
    setTimeout(() => setPaymentPhase('Confirming Booking...'), 2400);

    setTimeout(async () => {
      const transactionId = 'pay_' + Math.random().toString(36).substr(2, 9);
      
      try {
        if (user) {
          const { getUserProfile } = await import('../services/dbService');
          const freshProfile = await getUserProfile(user.uid) || {};
          
          const bookingRecord = {
            transactionId,
            userId: user.uid,
            userName: freshProfile.name || "Traveler",
            userEmail: user.email,
            destination: bookingData.destination,
            date: bookingData.date,
            package: bookingData.packageTitle || bookingData.package,
            transport: bookingData.transport,
            amount: bookingData.price === '$0' ? '3499' : bookingData.price,
            visitors: bookingData.visitors,
            status: 'Confirmed'
          };

          // 1. Create global booking
          await createBooking(bookingRecord);

          // 2. Update user profile
          const newTrip = {
            id: transactionId,
            destination: bookingData.destination,
            date: bookingData.date,
            package: bookingData.packageTitle || bookingData.package,
            price: bookingData.price === '$0' ? '3499' : bookingData.price,
            visitorsCount: bookingData.visitors.length,
            status: 'Upcoming',
            bookedAt: new Date().toISOString()
          };
          
          await updateUserProfile(user.uid, {
            activeTrips: [...(freshProfile.activeTrips || []), newTrip]
          });

          if (refreshProfile) {
            await refreshProfile();
          }
        }
        
        toast.success('Payment Successful!');
        navigate('/booking-success', { state: { transactionId } });
      } catch (error) {
        toast.error('Payment succeeded but failed to save trip to profile.');
        navigate('/booking-success', { state: { transactionId } });
      } finally {
        setIsProcessing(false);
        setPaymentPhase('');
      }
    }, 3500);
  };

  const updateData = (key, value) => {
    setBookingData({ ...bookingData, [key]: value });
  };

  const addVisitor = () => {
    setBookingData({
      ...bookingData,
      visitors: [...bookingData.visitors, { name: '', age: '', aadhar: '' }]
    });
  };

  const removeVisitor = (index) => {
    const newVisitors = bookingData.visitors.filter((_, i) => i !== index);
    setBookingData({ ...bookingData, visitors: newVisitors });
  };

  const updateVisitor = (index, field, value) => {
    const newVisitors = [...bookingData.visitors];
    newVisitors[index][field] = value;
    setBookingData({ ...bookingData, visitors: newVisitors });
  };

  const isStepValid = () => {
    if (step === 1) return bookingData.destination && bookingData.date;
    if (step === 2) return bookingData.package;
    if (step === 3) return bookingData.visitors.every(v => v.name && v.age && v.aadhar);
    if (step === 4) return bookingData.transport;
    return true;
  };

  const handleDateChange = (date) => {
    updateData('date', date);
  };

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Progress Tracker */}
        <div className="mb-12">
          <div className="flex justify-between items-center relative">
            <div className="absolute left-0 top-1/2 w-full h-1 bg-white/10 -z-10 -translate-y-1/2"></div>
            <div 
              className="absolute left-0 top-1/2 h-1 bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] -z-10 -translate-y-1/2 transition-all duration-500"
              style={{ width: `${((step - 1) / 4) * 100}%` }}
            ></div>
            
            {[
              { num: 1, label: 'Details', icon: <FiCalendar /> },
              { num: 2, label: 'Package', icon: <FiBriefcase /> },
              { num: 3, label: 'Visitors', icon: <FiUsers /> },
              { num: 4, label: 'Transport', icon: <FiNavigation /> },
              { num: 5, label: 'Review', icon: <FiCheckCircle /> }
            ].map(s => (
              <div key={s.num} className="flex flex-col items-center">
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-lg md:text-xl transition-colors duration-300 ${
                  step >= s.num 
                    ? 'bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]' 
                    : 'bg-[#1e293b] text-gray-400 border border-white/10'
                }`}>
                  {s.icon}
                </div>
                <span className={`mt-2 text-[10px] md:text-sm font-medium ${step >= s.num ? 'text-white' : 'text-gray-500'}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Area */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl min-h-[450px] relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <h2 className="text-3xl font-bold text-white mb-6">Where and When?</h2>
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Destination</label>
                  <div className="flex items-center bg-white/5 rounded-xl px-4 py-3 border border-white/10 focus-within:border-[var(--color-neon-cyan)] transition-colors">
                    <FiMapPin className="text-[var(--color-neon-cyan)] text-xl mr-3" />
                    <input type="text" value={bookingData.destination} readOnly className="w-full bg-transparent text-white focus:outline-none cursor-not-allowed opacity-80" />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Travel Date</label>
                  <div className="flex items-center bg-white/5 rounded-xl px-4 py-3 border border-white/10 focus-within:border-[var(--color-neon-cyan)] transition-colors">
                    <FiCalendar className="text-[var(--color-royal-purple)] text-xl mr-3" />
                    <DatePicker
                      selected={bookingData.date}
                      onChange={handleDateChange}
                      minDate={new Date()}
                      placeholderText="Select your travel dates"
                      className="w-full bg-transparent text-white focus:outline-none placeholder-gray-500"
                      dateFormat="MMMM d, yyyy"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-3xl font-bold text-white mb-6">Choose Your Package Type</h2>
                <div className="mb-6 bg-[var(--color-neon-cyan)]/10 border border-[var(--color-neon-cyan)] rounded-2xl p-8 text-center">
                  <FiCheckCircle className="text-5xl text-[var(--color-emerald)] mx-auto mb-4" />
                  <p className="text-white text-3xl font-bold mb-2">{bookingData.packageTitle}</p>
                  <p className="text-[var(--color-neon-cyan)] text-lg font-semibold">Premium {bookingData.package} Package</p>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold text-white">Visitor Details</h2>
                  <button onClick={addVisitor} className="flex items-center gap-2 bg-[var(--color-neon-cyan)]/20 text-[var(--color-neon-cyan)] px-4 py-2 rounded-xl border border-[var(--color-neon-cyan)]/30 hover:bg-[var(--color-neon-cyan)] hover:text-black transition-all font-bold">
                    <FiPlus /> Add Visitor
                  </button>
                </div>

                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {bookingData.visitors.map((visitor, index) => (
                    <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 relative">
                      {bookingData.visitors.length > 1 && (
                        <button onClick={() => removeVisitor(index)} className="absolute top-4 right-4 text-red-400 hover:text-red-300 transition-colors">
                          <FiTrash2 />
                        </button>
                      )}
                      <h4 className="text-[var(--color-neon-cyan)] font-bold mb-4 uppercase text-xs tracking-widest">Visitor {index + 1}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input 
                          type="text" placeholder="Full Name" value={visitor.name} onChange={(e) => updateVisitor(index, 'name', e.target.value)}
                          className="bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-neon-cyan)] outline-none" 
                        />
                        <input 
                          type="number" placeholder="Age" value={visitor.age} onChange={(e) => updateVisitor(index, 'age', e.target.value)}
                          className="bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-neon-cyan)] outline-none" 
                        />
                        <input 
                          type="text" placeholder="Aadhar Number" value={visitor.aadhar} onChange={(e) => updateVisitor(index, 'aadhar', e.target.value)}
                          className="bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-neon-cyan)] outline-none" 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-3xl font-bold text-white mb-6">Select Transportation</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {['Flight (First Class)', 'Flight (Economy)', 'Private Train Suite', 'Luxury Bus', 'Own Vehicle'].map(trans => (
                    <div 
                      key={trans}
                      onClick={() => updateData('transport', trans)}
                      className={`p-6 rounded-xl cursor-pointer border-2 transition-all ${
                        bookingData.transport === trans ? 'border-[var(--color-neon-cyan)] bg-[var(--color-neon-cyan)]/10' : 'border-white/10 bg-white/5 hover:border-white/30'
                      }`}
                    >
                      <h3 className="text-lg font-bold text-white">{trans}</h3>
                      <p className="text-gray-400 text-sm mt-1">Travel comfortably with our partner networks.</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-3xl font-bold text-white mb-6">Review Your Booking</h2>
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10 space-y-4">
                  <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-gray-400">Destination</span><span className="text-white font-bold">{bookingData.destination}</span></div>
                  <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-gray-400">Date</span><span className="text-white font-bold">{bookingData.date ? bookingData.date.toLocaleDateString() : ''}</span></div>
                  <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-gray-400">Visitors</span><span className="text-white font-bold">{bookingData.visitors.length} People</span></div>
                  <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-gray-400">Package</span><span className="text-white font-bold">{bookingData.packageTitle}</span></div>
                  <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-gray-400">Transport</span><span className="text-white font-bold">{bookingData.transport}</span></div>
                  <div className="pt-4 flex justify-between items-center">
                    <span className="text-xl text-gray-400">Total Price</span>
                    <span className="text-3xl font-black text-[var(--color-neon-cyan)]">₹{parseInt(bookingData.price).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex justify-between">
          <button onClick={prevStep} disabled={step === 1} className="px-8 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-colors disabled:opacity-0">Back</button>
          {step < 5 ? (
            <button onClick={nextStep} disabled={!isStepValid()} className="px-10 py-3 rounded-xl bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] text-white font-black hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100">Continue</button>
          ) : (
            <button onClick={handleComplete} disabled={isProcessing} className="px-10 py-3 rounded-xl bg-gradient-to-r from-[var(--color-emerald)] to-green-400 text-white font-black hover:scale-105 transition-all flex items-center gap-2 shadow-xl">
              {isProcessing ? <FiLoader className="animate-spin" /> : <FiCheckCircle />} {isProcessing ? 'Processing...' : 'Confirm & Pay'}
            </button>
          )}
        </div>
      </div>

      {/* Payment Processing Overlay */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md"
          >
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-[var(--color-neon-cyan)] rounded-full border-t-transparent animate-spin"></div>
                <FiCheckCircle className="absolute inset-0 m-auto text-4xl text-[var(--color-royal-purple)] opacity-50 animate-pulse" />
              </div>
              <motion.h3 
                key={paymentPhase}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-black text-white uppercase tracking-widest"
              >
                {paymentPhase}
              </motion.h3>
              <p className="text-gray-400 mt-4 text-sm max-w-xs mx-auto">Please do not close this window or refresh your browser.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookingFlow;
