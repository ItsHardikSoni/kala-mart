import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";

const supabaseUrl = "https://jwtdporejyjbqwzhrqsv.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp3dGRwb3JlanlqYnF3emhycXN2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMjY5NjksImV4cCI6MjA3MTgwMjk2OX0.b0kiG1y63fFAHTPJG4yI9nlfKZahQNAO4Ws5zMWQaQc";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Optional: check if user is already logged in or session exists
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        console.log("No active session, user will set new password via magic link");
      }
    });
  }, []);

  const handleResetPassword = async (e) => {
  e.preventDefault();
  if (newPassword !== confirmPassword) {
    setMessage("Passwords do not match.");
    return;
  }

  setLoading(true);
  setMessage("");

  // 1️⃣ Update password in Supabase Auth
  const { error: authError, data: authData } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (authError) {
    setMessage(authError.message);
    setLoading(false);
    return;
  }

  // 2️⃣ Update password in profiles table (optional, NOT SECURE to store plain password)
  const { error: tableError } = await supabase
    .from("profiles")
    .update({ password: newPassword }) // ideally, hash this
    .eq("id", authData.user.id);

  if (tableError) {
    setMessage("Password updated in Auth, but failed to update profiles table");
  } else {
    setMessage("Password updated successfully!");
    setTimeout(() => navigate("/login"), 2000);
  }

  setLoading(false);
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <form
        onSubmit={handleResetPassword}
        className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow"
      >
        <h2 className="text-2xl font-bold text-center">Reset Password</h2>

        {message && <p className="text-center text-sm text-primary mt-3">{message}</p>}

        <div>
          <Label htmlFor="newPassword">New Password</Label>
          <Input
            id="newPassword"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>

        <div>
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <Input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Updating..." : "Update Password"}
        </Button>
      </form>
    </div>
  );
};

export default ResetPassword;
