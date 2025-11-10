import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";

const supabaseUrl = "https://jwtdporejyjbqwzhrqsv.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp3dGRwb3JlanlqYnF3emhycXN2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMjY5NjksImV4cCI6MjA3MTgwMjk2OX0.b0kiG1y63fFAHTPJG4yI9nlfKZahQNAO4Ws5zMWQaQc";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  // Step 1: Send magic link / OTP to email
  const handleVerifyUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // 1️⃣ Check if email and phone match a profile in Supabase
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("email", email)
        .eq("phone", phone)
        .single();

      if (error || !data) {
        setMessage("Email and phone number do not match our records.");
        setLoading(false);
        return;
      }

      // 2️⃣ Send password reset link via Supabase
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: "http://localhost:8080/resetpassword", // Your reset password page
      });

      if (resetError) setMessage(resetError.message);
      else setMessage(
        "Password reset link sent! Please check your email (or spam folder)."
      );
    } catch (err) {
      console.error(err);
      setMessage("Unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold text-center">Forgot Password</h2>
        {message && <p className="text-center text-sm text-primary mt-3">{message}</p>}

        <div>
          <Label htmlFor="email">Enter your registered email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <Label htmlFor="phone">Registered Phone Number</Label>
          <Input
            id="phone"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+911234567890"
            required
          />
        </div>

        <Button onClick={handleVerifyUser} type="submit" className="w-full" disabled={loading}>
          {loading ? "Verifying..." : "Verify User"}
        </Button>
      </form>
    </div>
  );
};

export default ForgetPassword;
