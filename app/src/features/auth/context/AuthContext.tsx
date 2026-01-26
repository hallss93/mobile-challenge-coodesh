import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../../../core/supabase/client';
import { asyncStorageAdapter } from '../../../core/storage/asyncStorageAdapter';

type Credentials = {
  email: string;
  password: string;
  name?: string;
};

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  signIn: (credentials: Credentials) => Promise<void>;
  signUp: (credentials: Credentials) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const AUTH_USER_KEY = '@coodesh:auth_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const resolveSession = async () => {
      const storedUser = await asyncStorageAdapter.get<User>(AUTH_USER_KEY);
      if (isMounted && storedUser) {
        setUser(storedUser);
      }

      const { data } = await supabase.auth.getSession();
      if (!isMounted) return;
      const authenticatedUser = data?.session?.user ?? null;
      setUser(authenticatedUser);
      setLoading(false);

      if (authenticatedUser) {
        await asyncStorageAdapter.set(AUTH_USER_KEY, authenticatedUser);
      } else {
        await asyncStorageAdapter.remove(AUTH_USER_KEY);
      }
    };

    resolveSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);

      if (nextUser) {
        asyncStorageAdapter.set(AUTH_USER_KEY, nextUser);
      } else {
        asyncStorageAdapter.remove(AUTH_USER_KEY);
      }
    });

    return () => {
      isMounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async ({ email, password }: Credentials) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      throw new Error(error.message);
    }
  }, []);

  const signUp = useCallback(async ({ name, email, password }: Credentials) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: name
        ? {
            data: {
              full_name: name,
            },
          }
        : undefined,
    });
    if (error) {
      throw new Error(error.message);
    }
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    await asyncStorageAdapter.remove(AUTH_USER_KEY);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      signIn,
      signUp,
      signOut,
    }),
    [loading, signIn, signOut, signUp, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth precisa estar dentro de um AuthProvider');
  }
  return context;
}
