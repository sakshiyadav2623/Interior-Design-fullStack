import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import {
  isSupabaseConfigured,
  missingSupabaseVars,
  requireSupabase,
  setRememberMePreference,
  supabase,
} from '@/src/lib/supabase';

export type AppRole = 'customer' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  city: string;
  avatar_url: string;
  created_at?: string;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  role: AppRole;
  isAdmin: boolean;
  loading: boolean;
  isConfigured: boolean;
  missingVars: string[];
  refreshProfile: () => Promise<void>;
  signInWithPassword: (params: {
    email: string;
    password: string;
    rememberMe: boolean;
  }) => Promise<{ error: string | null }>;
  signUpWithPassword: (params: {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
  }) => Promise<{ error: string | null; requiresEmailVerification: boolean }>;
  signInWithGoogle: () => Promise<{ error: string | null }>;
  sendPasswordReset: (email: string) => Promise<{ error: string | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: string | null }>;
  updateProfile: (updates: {
    full_name: string;
    phone: string;
    city: string;
  }) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const POST_LOGIN_REDIRECT_KEY = 'sahacarah_post_login_redirect';

export function savePostLoginRedirect(path: string): void {
  try {
    if (path && !path.startsWith('/login') && !path.startsWith('/register')) {
      window.sessionStorage.setItem(POST_LOGIN_REDIRECT_KEY, path);
    }
  } catch {
    // ignore storage errors
  }
}

export function consumePostLoginRedirect(): string {
  try {
    const path = window.sessionStorage.getItem(POST_LOGIN_REDIRECT_KEY);
    window.sessionStorage.removeItem(POST_LOGIN_REDIRECT_KEY);
    return path || '/';
  } catch {
    return '/';
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [role, setRole] = useState<AppRole>('customer');
  const [loading, setLoading] = useState<boolean>(true);

  const loadProfileAndRole = useCallback(async (authUser: User) => {
    if (!supabase) return;

    try {
      const [{ data: profileData }, { data: roleData }] = await Promise.all([
        supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .maybeSingle(),
        supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', authUser.id)
          .maybeSingle(),
      ]);

      if (profileData) {
        setProfile(profileData as UserProfile);
      } else {
        setProfile({
          id: authUser.id,
          email: authUser.email ?? '',
          full_name:
            (authUser.user_metadata?.full_name as string) ||
            (authUser.user_metadata?.name as string) ||
            authUser.email?.split('@')[0] ||
            'Client',
          phone: (authUser.user_metadata?.phone as string) || '',
          city: '',
          avatar_url:
            (authUser.user_metadata?.avatar_url as string) ||
            (authUser.user_metadata?.picture as string) ||
            '',
        });
      }

      if (roleData?.role === 'admin') {
        setRole('admin');
      } else {
        setRole('customer');
      }
    } catch {
      setRole('customer');
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    if (user) {
      await loadProfileAndRole(user);
    }
  }, [user, loadProfileAndRole]);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    const client = supabase;
    let isMounted = true;

    const init = async () => {
      try {
        const {
          data: { session: currentSession },
        } = await client.auth.getSession();

        if (!isMounted) return;

        setSession(currentSession);
        setUser(currentSession?.user ?? null);

        if (currentSession?.user) {
          await loadProfileAndRole(currentSession.user);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    init();

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange(async (_event, nextSession) => {
      if (!isMounted) return;
      setSession(nextSession);
      setUser(nextSession?.user ?? null);

      if (nextSession?.user) {
        await loadProfileAndRole(nextSession.user);
      } else {
        setProfile(null);
        setRole('customer');
      }
      setLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [loadProfileAndRole]);

  const signInWithPassword = async ({
    email,
    password,
    rememberMe,
  }: {
    email: string;
    password: string;
    rememberMe: boolean;
  }) => {
    try {
      const client = requireSupabase();
      setRememberMePreference(rememberMe);
      const { error } = await client.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        return { error: error.message };
      }
      return { error: null };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Sign-in failed.',
      };
    }
  };

  const signUpWithPassword = async ({
    email,
    password,
    fullName,
    phone,
  }: {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
  }) => {
    try {
      const client = requireSupabase();
      setRememberMePreference(true);
      const { data, error } = await client.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            full_name: fullName.trim(),
            phone: phone?.trim() || '',
          },
        },
      });
      if (error) {
        return { error: error.message, requiresEmailVerification: false };
      }
      const requiresEmailVerification = !data.session;
      return { error: null, requiresEmailVerification };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Account creation failed.',
        requiresEmailVerification: false,
      };
    }
  };

  const signInWithGoogle = async () => {
    try {
      const client = requireSupabase();
      setRememberMePreference(true);
      const { error } = await client.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            prompt: 'select_account',
            access_type: 'offline',
          },
        },
      });
      if (error) {
        return { error: error.message };
      }
      return { error: null };
    } catch (err) {
      return {
        error:
          err instanceof Error
            ? err.message
            : 'Google Sign-In could not be initiated.',
      };
    }
  };

  const sendPasswordReset = async (email: string) => {
    try {
      const client = requireSupabase();
      const { error } = await client.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) {
        return { error: error.message };
      }
      return { error: null };
    } catch (err) {
      return {
        error:
          err instanceof Error
            ? err.message
            : 'Unable to send password reset email.',
      };
    }
  };

  const updatePassword = async (newPassword: string) => {
    try {
      const client = requireSupabase();
      const { error } = await client.auth.updateUser({
        password: newPassword,
      });
      if (error) {
        return { error: error.message };
      }
      return { error: null };
    } catch (err) {
      return {
        error:
          err instanceof Error ? err.message : 'Failed to update password.',
      };
    }
  };

  const updateProfile = async (updates: {
    full_name: string;
    phone: string;
    city: string;
  }) => {
    try {
      const client = requireSupabase();
      if (!user) return { error: 'Not authenticated.' };

      const { error } = await client
        .from('profiles')
        .upsert({
          id: user.id,
          email: user.email ?? '',
          full_name: updates.full_name.trim(),
          phone: updates.phone.trim(),
          city: updates.city.trim(),
        })
        .eq('id', user.id);

      if (error) {
        return { error: error.message };
      }

      await loadProfileAndRole(user);
      return { error: null };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Failed to save profile.',
      };
    }
  };

  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setSession(null);
    setProfile(null);
    setRole('customer');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        role,
        isAdmin: role === 'admin',
        loading,
        isConfigured: isSupabaseConfigured,
        missingVars: missingSupabaseVars,
        refreshProfile,
        signInWithPassword,
        signUpWithPassword,
        signInWithGoogle,
        sendPasswordReset,
        updatePassword,
        updateProfile,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
