import React, { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiBriefcase, FiHeart, FiStar, FiMapPin, FiBell } from 'react-icons/fi';
import BoardingPass from '../components/BoardingPass';

const Dashboard = () => {
  const { userProfile } = useAuth();

  // Dynamically sort active vs past trips based on the current date
  const { active, past, ongoingTrip } = useMemo(() => {
    const allTrips = [...(userProfile?.activeTrips || []), ...(userProfile?.pastTrips || [])];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const activeList = [];
    const pastList = [];
    let current = null;

    allTrips.forEach(trip => {
      if (!trip.date) return;
      const tripDate = new Date(trip.date);
      tripDate.setHours(0, 0, 0, 0);
      
      if (tripDate.getTime() === today.getTime()) {
        current = trip;
        activeList.push(trip);
      } else if (tripDate < today) {
        pastList.push({ ...trip, status: 'Completed' });
      } else {
        activeList.push(trip);
      }
    });

    return { active: activeList, past: pastList, ongoingTrip: current };
  }, [userProfile]);

  const stats = [
    { title: 'Active Trips', value: active.length, icon: <FiBriefcase />, color: 'from-blue-500 to-cyan-400' },
    { title: 'Past Trips', value: past.length, icon: <FiMapPin />, color: 'from-purple-500 to-pink-500' },
    { title: 'Wishlist', value: userProfile?.wishlist?.length || 0, icon: <FiHeart />, color: 'from-red-500 to-orange-500' },
    { title: 'Reviews', value: 0, icon: <FiStar />, color: 'from-yellow-400 to-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-primary-blue)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">Welcome back, {userProfile?.name || 'Traveler'}!</h1>
          <p className="text-gray-400 mt-2">Here is an overview of your premium travel experiences.</p>
        </div>

        {/* Ongoing Trip Notification */}
        {ongoingTrip && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 bg-gradient-to-r from-[var(--color-emerald)]/20 to-[var(--color-neon-cyan)]/20 border border-[var(--color-emerald)]/50 rounded-2xl p-6 flex items-center justify-between shadow-[0_0_20px_rgba(16,185,129,0.2)]"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--color-emerald)]/20 flex items-center justify-center text-[var(--color-emerald)] text-xl animate-pulse">
                <FiBell />
              </div>
              <div>
                <h2 className="text-white font-bold text-xl">Your trip is today!</h2>
                <p className="text-gray-300">Get ready for your amazing journey to <span className="font-bold text-[var(--color-neon-cyan)]">{ongoingTrip.destination}</span>. Have a safe and wonderful flight!</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white text-xl shadow-lg`}>
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Trips List Area */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Active Trips */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-2xl">
              <h2 className="text-2xl font-black text-white mb-8 uppercase tracking-tighter flex items-center gap-2">
                <FiBriefcase className="text-[var(--color-neon-cyan)]" /> Upcoming Trips
              </h2>
              {active.length > 0 ? (
                <div className="space-y-8">
                  {active.map((trip) => (
                    <BoardingPass key={trip.id} trip={trip} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-black/20 rounded-2xl border border-white/5">
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-500 text-3xl">
                    <FiBriefcase />
                  </div>
                  <p className="text-gray-400 text-lg mb-6 font-medium">No upcoming trips planned yet.</p>
                  <Link to="/packages" className="inline-block px-8 py-3 bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] hover:scale-105 text-white rounded-full transition-transform text-sm font-black uppercase tracking-widest shadow-xl">
                    Explore Packages
                  </Link>
                </div>
              )}
            </div>

            {/* Past Trips */}
            {past.length > 0 && (
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 opacity-70">
                <h2 className="text-xl font-bold text-gray-300 mb-6">Past Trips</h2>
                <div className="space-y-4">
                  {past.map((trip) => (
                    <div key={trip.id} className="bg-black/20 border border-white/5 rounded-xl p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 grayscale hover:grayscale-0 transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gray-500/20 flex items-center justify-center text-gray-400 text-xl">
                          <FiMapPin />
                        </div>
                        <div>
                          <h3 className="text-gray-300 font-bold text-lg">{trip.destination}</h3>
                          <p className="text-gray-500 text-sm">{trip.package} • {trip.date}</p>
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-gray-400 font-semibold text-sm mb-1">{trip.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Recommended Packages Sidebar */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 h-fit sticky top-24">
            <h2 className="text-xl font-bold text-white mb-6">Recommended For You</h2>
            <div className="space-y-4">
              <div className="relative h-32 rounded-xl overflow-hidden group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Paris" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">Paris Escape</span>
                </div>
              </div>
              <div className="relative h-32 rounded-xl overflow-hidden group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Taj Mahal" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">India Heritage</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
