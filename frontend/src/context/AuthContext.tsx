import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session, User, AuthError } from "@supabase/supabase-js";
import { supabase } from "@/supabaseClient";

type UserProfile = {
  id: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    pinCode?: string;
    country?: string;
  };
};

type AuthContextValue = {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const fetchUserProfile = async (userId: string): Promise<UserProfile | null> => {
  const { data, error } = await supabase
    .from("users")
    .select("id, name, email, phone, address")
    .eq("id", userId)
    .single();

  if (error) {
    console.error("Failed to fetch user profile:", error.message);
    return null;
  }

  return data;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const resolveProfile = useCallback(
    async (currentSession: Session | null) => {
      if (currentSession?.user) {
        const userProfile = await fetchUserProfile(currentSession.user.id);
        setProfile(userProfile);
      } else {
        setProfile(null);
      }
    },
    []
  );

  useEffect(() => {
    let isMounted = true;
    let initTimeout: NodeJS.Timeout;

    const initialiseSession = async () => {
      try {
        console.log('AuthContext: Initializing session...');

        // Check if we already have a session (fast check)
        const { data: { session: immediateSession } } = await supabase.auth.getSession();
        if (immediateSession?.user && isMounted) {
          console.log('AuthContext: Found immediate session, setting user');
          setSession(immediateSession);
          await resolveProfile(immediateSession);
          setLoading(false);
          return;
        }

        // Set a timeout to prevent indefinite loading (15 seconds for Netlify)
        initTimeout = setTimeout(() => {
          if (isMounted) {
            console.warn('AuthContext: Session initialization timeout, setting loading to false');
            setLoading(false);
          }
        }, 15000);

        // Add timeout to session retrieval (secondary check)
        const sessionPromise = supabase.auth.getSession();
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Session retrieval timeout')), 8000)
        );

        let initialSession: Session | null = null;
        let sessionError: AuthError | null = null;

        try {
          const result = await Promise.race([sessionPromise, timeoutPromise]);
          initialSession = result.data.session;
          sessionError = result.error;
        } catch (error) {
          console.error('AuthContext: Session retrieval timeout or error:', error);
          // Continue with null session
        }

        if (sessionError) {
          console.error('AuthContext: Session error:', sessionError);
          // Continue anyway - don't fail the entire initialization
        }

        if (!isMounted) return;

        console.log('AuthContext: Session retrieved:', !!initialSession);
        setSession(initialSession ?? null);

        if (initialSession?.user) {
          await resolveProfile(initialSession);
        } else {
          setProfile(null);
        }

      } catch (error) {
        console.error('AuthContext: Initialization error:', error);
        if (isMounted) {
          setSession(null);
          setProfile(null);
        }
      } finally {
        if (isMounted) {
          clearTimeout(initTimeout);
          setLoading(false);
          console.log('AuthContext: Initialization complete');
        }
      }
    };

    void initialiseSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, nextSession) => {
      if (!isMounted) {
        return;
      }

      console.log('AuthContext: Auth state changed:', event, !!nextSession);

      try {
        setSession(nextSession ?? null);
        await resolveProfile(nextSession ?? null);
      } catch (error) {
        console.error('AuthContext: Auth state change error:', error);
        setSession(null);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
      clearTimeout(initTimeout);
      subscription.unsubscribe();
    };
  }, [resolveProfile]);

  const handleRefreshProfile = useCallback(async () => {
    if (!session?.user) {
      setProfile(null);
      return;
    }

    const updatedProfile = await fetchUserProfile(session.user.id);
    setProfile(updatedProfile);
  }, [session?.user]);

  const handleSignOut = useCallback(async () => {
    try {
      console.log('AuthContext: Starting sign out process...');
      const { error } = await supabase.auth.signOut();

      if (error) {
        console.error("AuthContext: Supabase sign out error:", error);

        // Try to clear session manually if Supabase fails
        console.log('AuthContext: Attempting manual session cleanup...');

        // Clear local state as fallback
        setSession(null);
        setProfile(null);

        console.log('AuthContext: Manual cleanup completed');

      } else {
        console.log('AuthContext: Supabase sign out successful');
      }
    } catch (error) {
      console.error("AuthContext: Unexpected error during sign out:", error);

      // Final fallback - ensure local state is cleared
      console.log('AuthContext: Clearing state due to unexpected error...');
      setSession(null);
      setProfile(null);

      // Don't throw here - let the caller handle it
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      profile,
      loading,
      refreshProfile: handleRefreshProfile,
      signOut: handleSignOut,
    }),
    [session?.user, profile, loading, handleRefreshProfile, handleSignOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};

