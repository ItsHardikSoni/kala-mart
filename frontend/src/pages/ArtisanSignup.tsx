import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";

const ArtisanSignup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [craftCategory, setCraftCategory] = useState("");
  const [region, setRegion] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    // For now, just log the input values
    console.log("Artisan Signup submitted:", {
      name,
      email,
      password,
      businessName,
      craftCategory,
      region,
      description
    });
    // Redirect or show success message here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-12">
      <form onSubmit={handleSubmit} className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold text-center">Artisan Sign Up</h2>
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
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
          <Label htmlFor="businessName">Business Name</Label>
          <Input
            id="businessName"
            type="text"
            placeholder="Your business or shop name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="craftCategory">Craft Category</Label>
          <Select value={craftCategory} onValueChange={setCraftCategory} required>
            <SelectTrigger>
              <SelectValue placeholder="Select your craft category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pottery">Pottery</SelectItem>
              <SelectItem value="textiles">Textiles</SelectItem>
              <SelectItem value="jewelry">Jewelry</SelectItem>
              <SelectItem value="woodwork">Woodwork</SelectItem>
              <SelectItem value="metalwork">Metalwork</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="region">Region</Label>
          <Select value={region} onValueChange={setRegion} required>
            <SelectTrigger>
              <SelectValue placeholder="Select your region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="north-india">North India</SelectItem>
              <SelectItem value="south-india">South India</SelectItem>
              <SelectItem value="east-india">East India</SelectItem>
              <SelectItem value="west-india">West India</SelectItem>
              <SelectItem value="central-india">Central India</SelectItem>
              <SelectItem value="northeast-india">Northeast India</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Tell us about your craft and experience"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <Button type="submit" className="w-full">Sign Up as Artisan</Button>
        <p className="text-center text-sm">
          Already have an account?{" "}
          <a href="/login" className="text-primary underline">Login</a>
        </p>
      </form>
    </div>
  );
};

export default ArtisanSignup;
