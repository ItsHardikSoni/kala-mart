import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

const Account = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-card rounded-lg shadow p-6 space-y-4">
          <h1 className="text-2xl font-bold">My Account</h1>

          <div className="space-y-1 text-sm">
            <p>
              <span className="font-medium">Name:</span> {profile?.name ?? "Guest"}
            </p>
            <p>
              <span className="font-medium">Email:</span> {profile?.email ?? user?.email}
            </p>
            {profile?.phone && (
              <p>
                <span className="font-medium">Phone:</span> {profile.phone}
              </p>
            )}
          </div>

          <Button variant="destructive" className="w-full" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Account;


