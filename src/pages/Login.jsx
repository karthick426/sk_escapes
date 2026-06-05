import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { loginUser, loginWithGoogle, isAdmin } from '../services/authService';
import { FcGoogle } from 'react-icons/fc';

const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

const Login = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('user'); // 'user' or 'admin'
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      if (activeTab === 'admin') {
        // Enforce specific admin credentials during login flow
        if (!isAdmin(data.email) || data.password !== 'sarahbujju') {
          toast.error('Invalid admin credentials');
          return;
        }
      }

      try {
        await loginUser(data.email, data.password);
      } catch (authError) {
        // If admin login fails because the user doesn't exist in Firebase yet, auto-register them
        if (activeTab === 'admin' && (authError.code === 'auth/user-not-found' || authError.code === 'auth/invalid-credential')) {
          try {
            const { registerUser } = await import('../services/authService');
            const { createUserProfile } = await import('../services/dbService');
            const userCredential = await registerUser(data.email, data.password);
            await createUserProfile(userCredential.user.uid, {
              name: 'Admin',
              email: data.email,
              phone: '',
              profileImage: '',
            });
          } catch (regError) {
            throw authError; // throw original if registration also fails
          }
        } else {
          throw authError;
        }
      }

      toast.success(`${activeTab === 'admin' ? 'Admin ' : ''}Login successful!`);
      
      if (activeTab === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      toast.error(error.message || 'Failed to login');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      toast.success('Google login successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Google login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-primary-blue)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-[var(--color-neon-cyan)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-[var(--color-rose-pink)] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl z-10"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-royal-purple)]">
            Welcome Back
          </h2>
          <p className="text-gray-300 mt-2">Sign in to your account</p>
        </div>

        {/* Custom Tab Switcher */}
        <div className="flex bg-white/5 p-1 rounded-lg mb-6">
          <button
            onClick={() => setActiveTab('user')}
            className={`flex-1 py-2 rounded-md transition-all text-sm font-medium ${
              activeTab === 'user' 
                ? 'bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            User Login
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex-1 py-2 rounded-md transition-all text-sm font-medium ${
              activeTab === 'admin' 
                ? 'bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Admin Login
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input 
              {...register('email')} 
              type="email" 
              placeholder={activeTab === 'admin' ? "Admin Email" : "Email Address"} 
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--color-neon-cyan)] focus:ring-1 focus:ring-[var(--color-neon-cyan)] transition-colors"
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <input 
              {...register('password')} 
              type="password" 
              placeholder="Password" 
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-[var(--color-neon-cyan)] focus:ring-1 focus:ring-[var(--color-neon-cyan)] transition-colors"
            />
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>}
          </div>

          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-sm text-[var(--color-neon-cyan)] hover:underline">
              Forgot Password?
            </Link>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isSubmitting}
            type="submit"
            className="w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-[var(--color-royal-purple)] to-[var(--color-neon-cyan)] hover:opacity-90 transition-opacity flex justify-center items-center"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              'Sign In'
            )}
          </motion.button>
        </form>

        {activeTab === 'user' && (
          <>
            <div className="mt-6 flex items-center justify-between">
              <hr className="w-full border-white/10" />
              <span className="px-3 text-gray-400 text-sm">OR</span>
              <hr className="w-full border-white/10" />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGoogleLogin}
              className="mt-6 w-full flex items-center justify-center gap-3 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white"
            >
              <FcGoogle className="text-xl" />
              Continue with Google
            </motion.button>

            <div className="mt-6 text-center text-gray-400">
              Don't have an account?{' '}
              <Link to="/register" className="text-[var(--color-neon-cyan)] hover:underline">
                Sign Up
              </Link>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default Login;
