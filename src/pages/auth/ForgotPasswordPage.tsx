import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { z } from 'zod';
import { AuthLayout } from '@/src/pages/auth/AuthLayout';
import { useAuth } from '@/src/contexts/AuthContext';

const schema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
});

export const ForgotPasswordPage: React.FC = () => {
  const { sendPasswordReset, isConfigured } = useAuth();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const parsed = schema.safeParse({ email });
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? 'Invalid email.');
      return;
    }

    setSubmitting(true);
    const { error } = await sendPasswordReset(parsed.data.email);
    setSubmitting(false);

    if (error) {
      setErrorMessage(error);
      return;
    }
    setSent(true);
  };

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your registered email address and we will send a secure password recovery link."
    >
      {errorMessage && (
        <div
          role="alert"
          className="rounded-md border border-[#8F2D2D]/30 bg-[#FDF3F3] px-4 py-3 text-sm text-[#8F2D2D]"
        >
          {errorMessage}
        </div>
      )}

      {sent ? (
        <div className="rounded-lg border border-[#E5DEC9] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-[#2B5A3A]">
            <CheckCircle2 className="w-5 h-5" />
            <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
              Reset Link Sent
            </h2>
          </div>
          <p className="text-sm text-[#5B534B] leading-relaxed">
            If an account exists for <strong>{email}</strong>, a password reset
            link has been sent. Check your inbox and follow the link to choose a
            new password.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#9A7448] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sign In
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="forgot-email"
              className="block text-xs font-medium text-[#1C1A17] mb-1.5"
            >
              Registered Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#787067] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="forgot-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!isConfigured || submitting}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723] transition-colors disabled:opacity-50"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{submitting ? 'Sending Link...' : 'Send Reset Link'}</span>
          </button>

          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm text-[#5B534B] hover:text-[#1C1A17]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sign In
          </Link>
        </form>
      )}
    </AuthLayout>
  );
};
