import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';
import { getUserProfile } from '../services/dbService';
import { isAdmin } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          let profile = await getUserProfile(user.uid);
          
          if (!profile) {
            // Create a default profile if one doesn't exist (e.g., Google Login)
            const { createUserProfile } = await import('../services/dbService');
            await createUserProfile(user.uid, {
              name: user.displayName || 'Traveler',
              email: user.email,
              phoneNumber: user.phoneNumber || '',
              profileImage: user.photoURL || '',
            });
            profile = await getUserProfile(user.uid);
          }

          // Attach isAdmin flag
          setUserProfile({
            ...profile,
            isAdmin: isAdmin(user.email)
          });
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const refreshProfile = async () => {
    if (currentUser) {
      try {
        const profile = await getUserProfile(currentUser.uid);
        setUserProfile({
          ...profile,
          isAdmin: isAdmin(currentUser.email)
        });
      } catch (error) {
        console.error("Error refreshing profile:", error);
      }
    }
  };

  const value = {
    currentUser,
    userProfile,
    loading,
    refreshProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
