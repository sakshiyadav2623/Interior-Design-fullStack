import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Loader2, Lock } from 'lucide-react';
import { z } from 'zod';
import { AuthLayout } from '@/src/pages/auth/AuthLayout';
import { useAuth } from '@/src/contexts/AuthContext';
import { supabase } from '@/src/lib/supabase';

const schema = z
  .object({
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const ResetPasswordPage: React.FC = () => {
  const { updatePassword, session, isConfigured } = useAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [checkingRecovery, setCheckingRecovery] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const verifyRecovery = async () => {
      if (!supabase) {
        setCheckingRecovery(false);
        return;
      }
      const params = new URLSearchParams(window.location.search);
      const code = params.get('code');
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          setErrorMessage(error.message);
        }
      }
      setCheckingRecovery(false);
    };
    verifyRecovery();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const parsed = schema.safeParse({ password, confirmPassword });
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? 'Invalid password.');
      return;
    }

    setSubmitting(true);
    const { error } = await updatePassword(parsed.data.password);
    setSubmitting(false);

    if (error) {
      setErrorMessage(error);
      return;
    }

    setDone(true);
    setTimeout(() => navigate('/', { replace: true }), 1500);
  };

  return (
    <AuthLayout
      title="Set New Password"
      subtitle="Choose a new password for your Sahacarah Interior account."
    >
      {checkingRecovery ? (
        <div className="flex items-center gap-3 text-sm text-[#5B534B]">
          <Loader2 className="w-4 h-4 animate-spin text-[#9A7448]" />
          <span>Verifying recovery token...</span>
        </div>
      ) : done ? (
        <div className="rounded-lg border border-[#E5DEC9] bg-white p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#2B5A3A]">
            <CheckCircle2 className="w-5 h-5" />
            <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
              Password Updated
            </h2>
          </div>
          <p className="text-sm text-[#5B534B]">
            Your password has been updated. Redirecting you to the portal...
          </p>
        </div>
      ) : !session && isConfigured ? (
        <div className="rounded-lg border border-[#E5DEC9] bg-white p-6 space-y-4">
          <p className="text-sm text-[#8F2D2D]">
            {errorMessage ||
              'Your recovery link has expired or is invalid. Please request a new password reset link.'}
          </p>
          <Link
            to="/forgot-password"
            className="inline-block px-4 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
          >
            Request New Reset Link
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {errorMessage && (
            <div
              role="alert"
              className="rounded-md border border-[#8F2D2D]/30 bg-[#FDF3F3] px-4 py-3 text-sm text-[#8F2D2D]"
            >
              {errorMessage}
            </div>
          )}

          <div>
            <label
              htmlFor="new-pass"
              className="block text-xs font-medium text-[#1C1A17] mb-1.5"
            >
              New Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#787067] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="new-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="confirm-new-pass"
              className="block text-xs font-medium text-[#1C1A17] mb-1.5"
            >
              Confirm New Password
            </label>
            <input
              id="confirm-new-pass"
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full px-4 py-2.5 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
            />
          </div>

          <button
            type="submit"
            disabled={!isConfigured || submitting}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723] transition-colors disabled:opacity-50"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{submitting ? 'Updating...' : 'Update Password'}</span>
          </button>
        </form>
      )}
    </AuthLayout>
  );
};
