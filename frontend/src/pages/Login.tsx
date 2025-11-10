import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jwtdporejyjbqwzhrqsv.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp3dGRwb3JlanlqYnF3emhycXN2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMjY5NjksImV4cCI6MjA3MTgwMjk2OX0.b0kiG1y63fFAHTPJG4yI9nlfKZahQNAO4Ws5zMWQaQc";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Step 1: Authenticate user
      const { data, error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError) {
        setError(loginError.message);
        return;
      }

      const user = data.user;
      if (!user) {
        setError("Login failed. Please try again.");
        return;
      }

      // Step 2: Fetch user details from 'profiles' table
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("id, name, email")
        .eq("id", user.id)
        .single();

      if (profileError) {
        console.error("Profile fetch error:", profileError);
        setError("Failed to fetch user profile.");
        return;
      }

      console.log("Logged in user profile:", profile);

      // (Optional) You can store user data in localStorage or context
      localStorage.setItem("user", JSON.stringify(profile));

      alert(`Welcome back, ${profile.name}!`);
      navigate("/"); // Redirect after successful login
    } catch (err) {
      console.error(err);
      setError("Unexpected error occurred during login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form onSubmit={handleLogin} className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold text-center">Login</h2>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>

        <p className="text-center text-sm">
          Don’t have an account?{" "}
          <a href="/signup" className="text-primary underline">Sign Up</a>
        </p>
        <p className="text-center text-sm">
          Forgot password?{" "}
          <a href="/forgotPassword" className="text-primary underline">Forgot Password</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
