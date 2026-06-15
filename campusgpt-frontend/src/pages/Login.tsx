import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, Key } from 'lucide-react';
import API from '../services/api';

const loginSchema = z.zodSchema ? z.zodSchema : z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(1, { message: 'Password is required' }),
});

type LoginFormInput = z.infer<typeof loginSchema>;

const Login: React.FC = () => {
  const [apiError, setApiError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const successMessage = location.state?.successMessage || null;

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormInput) => {
    setLoading(true);
    setApiError(null);
    try {
      const response = await API.post('/api/auth/login', data);
      if (response.data?.success) {
        const { token, refreshToken, name, email, role } = response.data.data;
        localStorage.setItem('token', token);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('user', JSON.stringify({ name, email, role }));

        navigate('/dashboard');
      } else {
        setApiError(response.data?.message || 'Login failed');
      }
    } catch (err: any) {
      setApiError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center relative p-6 overflow-hidden">
      {/* Glow Orbs */}
      <div className="glow-orb-primary -top-40 -left-40"></div>
      <div className="glow-orb-secondary bottom-10 right-10"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md glass-panel p-8 rounded-3xl relative z-10 border border-slate-800/80 shadow-neon"
      >
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            CampusGPT
          </Link>
          <p className="text-slate-400 text-sm mt-2">Log in to continue your career journey</p>
        </div>

        {successMessage && (
          <div className="p-3 bg-emerald-500/20 border border-emerald-500/50 rounded-xl text-emerald-300 text-xs mb-6 text-center">
            {successMessage}
          </div>
        )}

        {apiError && (
          <div className="p-3 bg-rose-500/20 border border-rose-500/50 rounded-xl text-rose-300 text-xs mb-6 text-center">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                {...register('email')}
              />
            </div>
            {errors.email && <p className="text-rose-400 text-[11px] mt-1">{errors.email.message}</p>}
          </div>

          {/* Password Field */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-slate-400">Password</label>
              <button 
                type="button" 
                onClick={() => alert('For MVP: password recovery features are mockup. Try registering a new user.')}
                className="text-[10px] text-blue-400 hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                {...register('password')}
              />
            </div>
            {errors.password && <p className="text-rose-400 text-[11px] mt-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-sm tracking-wide shadow-neon hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-slate-100 border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                Log In <LogIn className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-slate-400 text-xs text-center mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-400 hover:underline">
            Register free
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
