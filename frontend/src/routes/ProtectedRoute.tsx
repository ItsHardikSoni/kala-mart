import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  const [showTimeout, setShowTimeout] = useState(false);

  // Add a more generous client-side timeout (10 seconds for Netlify)
  useEffect(() => {
    if (loading) {
      const timeout = setTimeout(() => {
        console.warn('ProtectedRoute: Auth check timeout after 10s, checking if user exists...');
        setShowTimeout(true);
      }, 10000); // Increased from 5 to 10 seconds

      return () => clearTimeout(timeout);
    } else {
      setShowTimeout(false);
    }
  }, [loading]);

  // Show loading spinner with better UX
  if (loading && !showTimeout) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Checking authentication…</p>
        <p className="text-xs text-muted-foreground mt-2">This may take a moment on slower connections</p>
      </div>
    );
  }

  // If user exists, allow access immediately (even if still loading)
  // This prevents authenticated users from being redirected to login
  if (user) {
    console.log('ProtectedRoute: User authenticated, allowing access');
    return children;
  }

  // If still loading after timeout, redirect to login
  if (loading && showTimeout) {
    console.warn('ProtectedRoute: Auth check timed out, redirecting to login');
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // If not loading and no user, redirect to login
  if (!loading && !user) {
    console.log('ProtectedRoute: No user and not loading, redirecting to login');
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Still loading, show loading screen
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
      <p className="text-muted-foreground">Checking authentication…</p>
      <p className="text-xs text-muted-foreground mt-2">This may take a moment on slower connections</p>
    </div>
  );

  return children;
};

export default ProtectedRoute;

