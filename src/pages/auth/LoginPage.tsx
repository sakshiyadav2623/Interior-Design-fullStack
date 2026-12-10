import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react';
import { z } from 'zod';
import { AuthLayout } from '@/src/pages/auth/AuthLayout';
import { GoogleLogo } from '@/src/components/BrandMark';
import {
  savePostLoginRedirect,
  useAuth,
} from '@/src/contexts/AuthContext';

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export const LoginPage: React.FC = () => {
  const { signInWithPassword, signInWithGoogle, isConfigured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { from?: string; message?: string } | null;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [oauthSetupHint, setOauthSetupHint] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? 'Invalid credentials.');
      return;
    }

    setSubmitting(true);
    const { error } = await signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
      rememberMe,
    });
    setSubmitting(false);

    if (error) {
      setErrorMessage(error);
      return;
    }

    navigate(state?.from || '/', { replace: true });
  };

  const handleGoogleLogin = async () => {
    setErrorMessage(null);
    setOauthSetupHint(false);
    if (state?.from) {
      savePostLoginRedirect(state.from);
    }
    setGoogleLoading(true);
    const { error } = await signInWithGoogle();
    if (error) {
      setGoogleLoading(false);
      setErrorMessage(error);
      if (
        error.toLowerCase().includes('provider') ||
        error.toLowerCase().includes('oauth') ||
        error.toLowerCase().includes('not enabled')
      ) {
        setOauthSetupHint(true);
      }
    }
  };

  return (
    <AuthLayout
      title="Client Sign In"
      subtitle="Sign in to access Sahacarah Interior galleries, pricing calculator, project inquiries, and your personal dashboard."
    >
      {state?.message && (
        <div className="rounded-md border border-[#9A7448]/40 bg-[#F2EDE4] px-4 py-3 text-sm text-[#1C1A17]">
          {state.message}
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="rounded-md border border-[#8F2D2D]/30 bg-[#FDF3F3] px-4 py-3 text-sm text-[#8F2D2D]"
        >
          {errorMessage}
        </div>
      )}

      {oauthSetupHint && (
        <div className="rounded-md border border-[#E5DEC9] bg-white p-4 text-xs text-[#5B534B] space-y-2">
          <p className="font-semibold text-[#1C1A17]">
            Google Sign-In Setup Required in Supabase
          </p>
          <p>
            1. Create an OAuth Client ID &amp; Secret in Google Cloud Console.
            <br />
            2. Add your Supabase callback URL to Google Authorized Redirect URIs.
            <br />
            3. Enable Google under Supabase Authentication → Sign In /
            Providers → Google and add <code className="font-mono">{window.location.origin}/auth/callback</code> to Redirect URLs.
          </p>
        </div>
      )}

      <div className="space-y-4">
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={!isConfigured || googleLoading || submitting}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-md border border-[#D8CFC0] bg-white text-sm font-medium text-[#1C1A17] hover:bg-[#F2EDE4]/60 transition-colors disabled:opacity-50"
        >
          {googleLoading ? (
            <Loader2 className="w-5 h-5 animate-spin text-[#9A7448]" />
          ) : (
            <GoogleLogo className="w-5 h-5" />
          )}
          <span>Continue with Google</span>
        </button>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-[#E5DEC9]" />
          <span className="px-3 text-xs text-[#787067]">
            or sign in with email
          </span>
          <div className="flex-grow border-t border-[#E5DEC9]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="login-email"
              className="block text-xs font-medium text-[#1C1A17] mb-1.5"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#787067] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="login-password"
                className="block text-xs font-medium text-[#1C1A17]"
              >
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-[#9A7448] hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#787067] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-10 pr-10 py-2.5 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#787067] hover:text-[#1C1A17]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs text-[#5B534B] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-[#D8CFC0] accent-[#9A7448]"
            />
            <span>Remember me on this device</span>
          </label>

          <button
            type="submit"
            disabled={!isConfigured || submitting || googleLoading}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723] transition-colors disabled:opacity-50"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{submitting ? 'Signing In...' : 'Sign In'}</span>
          </button>
        </form>

        <p className="text-center text-sm text-[#5B534B] pt-2">
          New to Sahacarah Interior?{' '}
          <Link
            to="/register"
            state={state}
            className="font-medium text-[#9A7448] hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};
