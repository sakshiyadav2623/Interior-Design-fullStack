import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { AuthLayout } from '@/src/pages/auth/AuthLayout';
import { consumePostLoginRedirect } from '@/src/contexts/AuthContext';
import { supabase } from '@/src/lib/supabase';

export const AuthCallbackPage: React.FC = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>(
    'verifying'
  );
  const [message, setMessage] = useState(
    'Completing authentication and verifying your session...'
  );

  useEffect(() => {
    let active = true;

    const handleCallback = async () => {
      if (!supabase) {
        if (!active) return;
        setStatus('error');
        setMessage(
          'Supabase environment variables are not configured yet. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.'
        );
        return;
      }

      const searchParams = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(
        window.location.hash.replace(/^#/, '')
      );

      const oauthError =
        searchParams.get('error_description') ||
        hashParams.get('error_description') ||
        searchParams.get('error') ||
        hashParams.get('error');

      if (oauthError) {
        if (!active) return;
        setStatus('error');
        setMessage(oauthError);
        return;
      }

      const code = searchParams.get('code');
      const tokenHash = searchParams.get('token_hash');
      const type = searchParams.get('type');

      try {
        const {
          data: { session: existingSession },
        } = await supabase.auth.getSession();

        if (!existingSession) {
          if (code) {
            const { error } = await supabase.auth.exchangeCodeForSession(code);
            if (error) throw error;
          } else if (tokenHash && type) {
            const { error } = await supabase.auth.verifyOtp({
              token_hash: tokenHash,
              type: type as
                | 'signup'
                | 'recovery'
                | 'invite'
                | 'magiclink'
                | 'email_change'
                | 'email',
            });
            if (error) throw error;
          }
        }

        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;
        if (!session) {
          throw new Error(
            'No active session found after callback. Please sign in again.'
          );
        }

        if (!active) return;
        setStatus('success');
        setMessage('Session verified. Redirecting to your workspace...');

        const destination =
          type === 'recovery' ? '/reset-password' : consumePostLoginRedirect();

        setTimeout(() => {
          if (active) {
            navigate(destination, { replace: true });
          }
        }, 700);
      } catch (err) {
        if (!active) return;
        setStatus('error');
        setMessage(
          err instanceof Error
            ? err.message
            : 'Authentication verification failed. Please try signing in again.'
        );
      }
    };

    handleCallback();

    return () => {
      active = false;
    };
  }, [navigate]);

  return (
    <AuthLayout
      title="Authentication Callback"
      subtitle="Verifying OAuth and email confirmation credentials with Supabase."
    >
      <div className="rounded-lg border border-[#E5DEC9] bg-white p-6 space-y-4">
        {status === 'verifying' && (
          <div className="flex items-center gap-3 text-sm text-[#1C1A17]">
            <Loader2 className="w-5 h-5 animate-spin text-[#9A7448] shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {status === 'success' && (
          <div className="flex items-center gap-3 text-sm text-[#2B5A3A]">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{message}</span>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-4">
            <div className="flex items-start gap-3 text-sm text-[#8F2D2D]">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
            <Link
              to="/login"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723]"
            >
              Back to Sign In
            </Link>
          </div>
        )}
      </div>
    </AuthLayout>
  );
};
