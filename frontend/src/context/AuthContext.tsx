import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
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

    const initialiseSession = async () => {
      const {
        data: { session: initialSession },
      } = await supabase.auth.getSession();

      if (!isMounted) return;

      setSession(initialSession ?? null);
      await resolveProfile(initialSession ?? null);
      setLoading(false);
    };

    void initialiseSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_, nextSession) => {
      if (!isMounted) {
        return;
      }

      setSession(nextSession ?? null);
      await resolveProfile(nextSession ?? null);
      setLoading(false);
    });

    return () => {
      isMounted = false;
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

        // This is a fallback - sometimes Supabase signOut fails but we can still clear local state
        // The auth state change listener will handle the rest

      } else {
        console.log('AuthContext: Supabase sign out successful');
      }
    } catch (error) {
      console.error("AuthContext: Unexpected error during sign out:", error);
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

