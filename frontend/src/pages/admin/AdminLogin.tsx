import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Shield, Lock, Mail, AlertCircle, ArrowRight } from 'lucide-react';
import Logo from '../../components/common/Logo';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { IMAGES } from '../../utils/images';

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
        err.response?.data?.message || 'Invalid credentials. Please verify your email and password.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-supreme-dark flex flex-col items-center justify-center p-4 relative overflow-hidden text-supreme-ivory">
      {/* Background Ambience */}
      <div
        className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-luminosity filter contrast-125 pointer-events-none"
        style={{ backgroundImage: `url(${IMAGES.workshopInterior})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-supreme-dark via-supreme-dark/95 to-supreme-dark/80" />
      <div className="absolute inset-0 bg-industrial-grain opacity-40 pointer-events-none" />

      <div className="max-w-md w-full relative z-10 space-y-6">
        {/* Brand Logo */}
        <div className="flex flex-col items-center text-center space-y-3">
          <Logo size="lg" to="/" variant="light" />
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-xs bg-supreme-green/30 border border-supreme-green text-[10px] font-heading font-bold uppercase tracking-badge text-supreme-silver">
            <Shield className="w-3 h-3 text-supreme-copper" />
            <span>Authorized Management Access</span>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-supreme-charcoal border border-supreme-charcoal-border rounded-sm p-8 shadow-workshop relative overflow-hidden">
          <div className="border-b border-supreme-charcoal-border pb-4 mb-6">
            <h2 className="font-heading font-bold text-xl uppercase tracking-wider text-supreme-ivory">
              Sign In to Workshop Portal
            </h2>
            <p className="text-xs text-supreme-silver mt-1 font-sans">
              Enter your administrative credentials to manage products, enquiries, and settings.
            </p>
          </div>

          {serverError && (
            <div className="mb-5 p-3 rounded-xs bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  {...register('email')}
                  placeholder="admin@supremebatteries.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xs bg-supreme-dark border border-supreme-charcoal-border text-supreme-ivory text-xs sm:text-sm focus:outline-none focus:border-supreme-copper transition-colors placeholder:text-supreme-grey"
                />
                <Mail className="w-4 h-4 text-supreme-grey absolute left-3.5 top-3" />
              </div>
              {errors.email && (
                <p className="text-red-400 text-[11px] mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  {...register('password')}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xs bg-supreme-dark border border-supreme-charcoal-border text-supreme-ivory text-xs sm:text-sm focus:outline-none focus:border-supreme-copper transition-colors placeholder:text-supreme-grey"
                />
                <Lock className="w-4 h-4 text-supreme-grey absolute left-3.5 top-3" />
              </div>
              {errors.password && (
                <p className="text-red-400 text-[11px] mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xs bg-supreme-copper hover:bg-supreme-copper-hover disabled:bg-supreme-grey text-supreme-ivory font-heading font-bold uppercase tracking-wider text-xs transition-colors shadow-copper flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-supreme-ivory border-r-transparent rounded-full animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Enter Workshop Center</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-4 border-t border-supreme-charcoal-border text-center">
            <Link
              to="/"
              className="text-xs font-heading uppercase tracking-wider text-supreme-silver hover:text-supreme-copper transition-colors"
            >
              &larr; Return to Public Website
            </Link>
          </div>
        </div>

        <p className="text-center text-[11px] font-mono text-supreme-grey">
          Supreme Batteries • Kagal, Kolhapur District, Maharashtra
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
