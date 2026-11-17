import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Shield, Lock, Mail, AlertCircle, ArrowRight } from 'lucide-react';
import Logo from '../../components/common/Logo';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  const from = (location.state as any)?.from?.pathname || '/admin/dashboard';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);
    try {
      const res = await api.post('/auth/login', data);
      if (res.data.success && res.data.data) {
        login(res.data.data.token, res.data.data.user);
        navigate(from, { replace: true });
      } else {
        setServerError(res.data.message || 'Login failed.');
      }
    } catch (err: any) {
      setServerError(
        err.response?.data?.message || 'Invalid login credentials. Please check your email and password.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-supreme-dark flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-automotive-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-supreme-blue/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-md w-full relative z-10 space-y-6">
        {/* Brand Logo */}
        <div className="flex flex-col items-center text-center space-y-2">
          <Logo size="lg" to="/" />
          <span className="text-xs uppercase font-mono tracking-widest text-supreme-grey pt-1">
            Authorized Personnel Portal
          </span>
        </div>

        {/* Login Card */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-2xl p-8 shadow-automotive relative overflow-hidden">
          <div className="flex items-center gap-2 border-b border-supreme-border pb-4 mb-6">
            <Shield className="w-5 h-5 text-supreme-blue" />
            <h2 className="font-heading font-bold text-xl uppercase tracking-wider text-white">
              Admin Authentication
            </h2>
          </div>

          {serverError && (
            <div className="mb-4 p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  {...register('email')}
                  placeholder="admin@supremebatteries.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue transition-colors"
                />
                <Mail className="w-4 h-4 text-supreme-grey absolute left-3.5 top-3" />
              </div>
              {errors.email && (
                <p className="text-rose-400 text-[11px] mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  {...register('password')}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue transition-colors"
                />
                <Lock className="w-4 h-4 text-supreme-grey absolute left-3.5 top-3" />
              </div>
              {errors.password && (
                <p className="text-rose-400 text-[11px] mt-1">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
            >
              {isSubmitting ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-supreme-border/60 text-center text-[11px] text-supreme-grey">
            Protected system. Public registration is disabled by policy.
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="text-xs text-supreme-grey hover:text-supreme-blue transition-colors"
          >
            &larr; Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
