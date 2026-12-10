import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Eye, EyeOff, Loader2, Lock, Mail, Phone, User } from 'lucide-react';
import { z } from 'zod';
import { AuthLayout } from '@/src/pages/auth/AuthLayout';
import { GoogleLogo } from '@/src/components/BrandMark';
import { useAuth } from '@/src/contexts/AuthContext';

const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Please enter your full name.'),
    phone: z.string().trim().optional(),
    email: z.string().trim().email('Please enter a valid email address.'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters long.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const RegisterPage: React.FC = () => {
  const { signUpWithPassword, signInWithGoogle, isConfigured } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [verificationSent, setVerificationSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const parsed = registerSchema.safeParse({
      fullName,
      phone,
      email,
      password,
      confirmPassword,
    });
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? 'Invalid details.');
      return;
    }

    setSubmitting(true);
    const { error, requiresEmailVerification } = await signUpWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
    });
    setSubmitting(false);

    if (error) {
      setErrorMessage(error);
      return;
    }

    if (requiresEmailVerification) {
      setVerificationSent(true);
    } else {
      navigate('/', { replace: true });
    }
  };

  if (verificationSent) {
    return (
      <AuthLayout
        title="Verify Your Email"
        subtitle="Confirm your email address to activate your Sahacarah Interior client account."
      >
        <div className="rounded-lg border border-[#E5DEC9] bg-white p-6 space-y-4">
          <div className="flex items-center gap-3 text-[#2B5A3A]">
            <CheckCircle2 className="w-6 h-6 shrink-0" />
            <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
              Verification Email Dispatched
            </h2>
          </div>
          <p className="text-sm text-[#5B534B] leading-relaxed">
            We sent a verification link to <strong>{email}</strong>. Open the
            link in your inbox to verify your account and return directly to the
            portal.
          </p>
          <div className="pt-2">
            <Link
              to="/login"
              className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723]"
            >
              Return to Sign In
            </Link>
          </div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Register for a private Sahacarah Interior client account to save projects, calculate interior budgets, and track consultations."
    >
      {errorMessage && (
        <div
          role="alert"
          className="rounded-md border border-[#8F2D2D]/30 bg-[#FDF3F3] px-4 py-3 text-sm text-[#8F2D2D]"
        >
          {errorMessage}
        </div>
      )}

      <div className="space-y-4">
        <button
          type="button"
          onClick={async () => {
            setErrorMessage(null);
            const { error } = await signInWithGoogle();
            if (error) setErrorMessage(error);
          }}
          disabled={!isConfigured || submitting}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-md border border-[#D8CFC0] bg-white text-sm font-medium text-[#1C1A17] hover:bg-[#F2EDE4]/60 transition-colors disabled:opacity-50"
        >
          <GoogleLogo className="w-5 h-5" />
          <span>Continue with Google</span>
        </button>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-[#E5DEC9]" />
          <span className="px-3 text-xs text-[#787067]">
            or register with email
          </span>
          <div className="flex-grow border-t border-[#E5DEC9]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          <div>
            <label
              htmlFor="reg-name"
              className="block text-xs font-medium text-[#1C1A17] mb-1"
            >
              Full Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#787067] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-phone"
              className="block text-xs font-medium text-[#1C1A17] mb-1"
            >
              Phone Number (Optional)
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#787067] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 ..."
                className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="block text-xs font-medium text-[#1C1A17] mb-1"
            >
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#787067] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-pass"
              className="block text-xs font-medium text-[#1C1A17] mb-1"
            >
              Password (minimum 8 characters) *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#787067] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-pass"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                className="w-full pl-10 pr-10 py-2.5 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#787067]"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-confirm"
              className="block text-xs font-medium text-[#1C1A17] mb-1"
            >
              Confirm Password *
            </label>
            <input
              id="reg-confirm"
              type={showPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              className="w-full px-4 py-2.5 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
            />
          </div>

          <button
            type="submit"
            disabled={!isConfigured || submitting}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723] transition-colors disabled:opacity-50"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{submitting ? 'Creating Account...' : 'Create Account'}</span>
          </button>
        </form>

        <p className="text-center text-sm text-[#5B534B] pt-2">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-[#9A7448] hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};
