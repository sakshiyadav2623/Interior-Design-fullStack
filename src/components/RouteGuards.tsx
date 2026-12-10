import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Loader2, ShieldAlert } from 'lucide-react';
import { savePostLoginRedirect, useAuth } from '@/src/contexts/AuthContext';

const FullscreenAuthLoader: React.FC = () => (
  <div className="min-h-screen bg-[#FAF8F4] flex flex-col items-center justify-center px-6">
    <div className="flex flex-col items-center gap-4">
      <Loader2 className="w-7 h-7 animate-spin text-[#9A7448]" />
      <p className="text-sm tracking-wide text-[#5B534B]">
        Verifying your Sahacarah Interior session...
      </p>
    </div>
  </div>
);

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user, session, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <FullscreenAuthLoader />;
  }

  if (!user || !session) {
    const requestedPath = `${location.pathname}${location.search}${location.hash}`;
    savePostLoginRedirect(requestedPath);
    return <Navigate to="/login" state={{ from: requestedPath }} replace />;
  }

  return <>{children}</>;
};

export const AdminRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user, session, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <FullscreenAuthLoader />;
  }

  if (!user || !session) {
    const requestedPath = `${location.pathname}${location.search}${location.hash}`;
    savePostLoginRedirect(requestedPath);
    return <Navigate to="/login" state={{ from: requestedPath }} replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center px-6 py-24">
        <div className="max-w-md w-full bg-white border border-[#E5DEC9] rounded-xl p-8 text-center">
          <div className="w-12 h-12 rounded-lg bg-[#1C1A17] text-[#B88B58] flex items-center justify-center mx-auto mb-5">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display text-3xl text-[#1C1A17] font-semibold">
            Administrator Access Required
          </h1>
          <p className="text-sm text-[#5B534B] mt-3 leading-relaxed">
            Your account is registered as a customer. Administrator privileges
            are verified strictly through the Supabase{' '}
            <span className="font-mono text-xs">user_roles</span> table.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <a
              href="/dashboard"
              className="px-5 py-2.5 text-sm font-medium bg-[#1C1A17] text-[#FAF8F4] rounded-md hover:bg-[#2B2723] transition-colors"
            >
              Go to Client Dashboard
            </a>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export const PublicOnlyRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user, session, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <FullscreenAuthLoader />;
  }

  if (user && session) {
    const state = location.state as { from?: string } | null;
    return <Navigate to={state?.from || '/'} replace />;
  }

  return <>{children}</>;
};
