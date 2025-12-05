import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Edit, MapPin, Package, Save, X, RefreshCw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { supabase } from "@/supabaseClient";

const Account = () => {
  const { user, profile, signOut, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [refreshing, setRefreshing] = useState(false);

  // Profile and address editing states
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // Profile data state
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  // Address data state
  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    pinCode: "",
    country: "India"
  });

  // Update states when profile changes
  useEffect(() => {
    if (profile) {
      setProfileData({
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || ""
      });

      if (profile.address) {
        setAddress({
          street: profile.address.street || "",
          city: profile.address.city || "",
          state: profile.address.state || "",
          pinCode: profile.address.pinCode || "",
          country: profile.address.country || "India"
        });
      } else {
        // Reset address if no address in profile
        setAddress({
          street: "",
          city: "",
          state: "",
          pinCode: "",
          country: "India"
        });
      }
    } else {
      // Reset all data if no profile
      setProfileData({
        name: "",
        email: "",
        phone: ""
      });
      setAddress({
        street: "",
        city: "",
        state: "",
        pinCode: "",
        country: "India"
      });
    }
  }, [profile]);

  // Mock order history data
  const orderHistory = [
    {
      id: "ORD001",
      date: "2024-01-15",
      items: ["Madhubani Painting", "Banarasi Saree"],
      total: 15200,
      status: "Delivered",
      statusColor: "green"
    },
  ];

  const handleLogout = async () => {
    try {
      console.log('Attempting to logout...');
      await signOut();
      console.log('Logout successful, redirecting...');
      // Force a page reload to ensure all state is cleared
      window.location.href = "/";
    } catch (error) {
      console.error('Error during logout:', error);

      // Try a more aggressive logout approach
      try {
        console.log('Attempting fallback logout...');
        // Clear local storage manually
        localStorage.removeItem('kalaMitra_cart');
        localStorage.removeItem('kalaMitra_watchlist');

        // Force redirect anyway
        window.location.href = "/";
      } catch (fallbackError) {
        console.error('Fallback logout also failed:', fallbackError);
        alert('Logout failed completely. Please refresh the page and try again.');
      }
    }
  };

  const handleSaveProfile = async () => {
    if (!user?.id) return;

    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from('users')
        .update({
          name: profileData.name,
          email: profileData.email,
          phone: profileData.phone
        })
        .eq('id', user.id);

      if (error) {
        console.error('Error updating profile:', error);
        alert('Failed to update profile. Please try again.');
      } else {
        await refreshProfile();
        setIsEditingProfile(false);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleSaveAddress = async () => {
    if (!user?.id) return;

    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from('users')
        .update({
          address: {
            street: address.street,
            city: address.city,
            state: address.state,
            pinCode: address.pinCode,
            country: address.country
          }
        })
        .eq('id', user.id);

      if (error) {
        console.error('Error updating address:', error);
        alert('Failed to update address. Please try again.');
      } else {
        await refreshProfile();
        setIsEditingAddress(false);
      }
    } catch (error) {
      console.error('Error saving address:', error);
      alert('Failed to update address. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancelProfileEdit = () => {
    setProfileData({
      name: profile?.name || "",
      email: profile?.email || "",
      phone: profile?.phone || ""
    });
    setIsEditingProfile(false);
  };

  const handleCancelAddressEdit = () => {
    if (profile?.address) {
      setAddress({
        street: profile.address.street || "",
        city: profile.address.city || "",
        state: profile.address.state || "",
        pinCode: profile.address.pinCode || "",
        country: profile.address.country || "India"
      });
    }
    setIsEditingAddress(false);
  };

  const handleManualRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshProfile();
    } catch (error) {
      console.error('Error refreshing profile:', error);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Profile Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <span className="mr-2">👤</span>
                  {t('Profile Information')}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleManualRefresh}
                    disabled={refreshing}
                  >
                    <RefreshCw className={`mr-1 h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
                    {refreshing ? t('Refreshing...') : t('Refresh')}
                  </Button>
                  {!isEditingProfile && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditingProfile(true)}
                    >
                      <Edit className="mr-1 h-4 w-4" />
                      {t('Edit Profile')}
                    </Button>
                  )}
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {isEditingProfile ? (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t('Full Name')}</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('Email Address')}</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t('Phone Number')}</Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSaveProfile} disabled={isUpdating}>
                      <Save className="mr-1 h-4 w-4" />
                      {isUpdating ? t('Saving...') : t('Save Profile')}
                    </Button>
                    <Button variant="outline" onClick={handleCancelProfileEdit} disabled={isUpdating}>
                      <X className="mr-1 h-4 w-4" />
                      {t('Cancel')}
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">{t('Full Name')}</Label>
                      <p className="text-lg font-medium">{profile?.name ?? "Guest"}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">{t('Email Address')}</Label>
                      <p className="text-lg font-medium">{profile?.email ?? user?.email}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">{t('Phone Number')}</Label>
                      <p className="text-lg font-medium">{profile?.phone ?? "Not provided"}</p>
                    </div>
                  </div>

                  {/* Address Summary */}
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-medium mb-4">{t('Delivery Address')}</h3>
                    {address.street || address.city || address.state || address.pinCode ? (
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <p className="font-medium">{address.street}</p>
                        <p>{address.city}, {address.state} - {address.pinCode}</p>
                        <p className="text-muted-foreground">{address.country}</p>
                      </div>
                    ) : (
                      <p className="text-muted-foreground italic">{t('No address saved')}</p>
                    )}
                  </div>

                  <Separator />

                  <div className="flex gap-4">
                    <Button variant="destructive" onClick={handleLogout}>
                      {t('Logout')}
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Address Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <MapPin className="mr-2 h-5 w-5" />
                  {t('Delivery Address')}
                </span>
                {!isEditingAddress && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditingAddress(true)}
                  >
                    <Edit className="mr-1 h-4 w-4" />
                    {t('Edit Address')}
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isEditingAddress ? (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="street">{t('Street Address')}</Label>
                    <Input
                      id="street"
                      value={address.street}
                      onChange={(e) => setAddress(prev => ({ ...prev, street: e.target.value }))}
                      placeholder="Enter your complete street address"
                    />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">{t('City')}</Label>
                      <Input
                        id="city"
                        value={address.city}
                        onChange={(e) => setAddress(prev => ({ ...prev, city: e.target.value }))}
                        placeholder="Enter city"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">{t('State')}</Label>
                      <Input
                        id="state"
                        value={address.state}
                        onChange={(e) => setAddress(prev => ({ ...prev, state: e.target.value }))}
                        placeholder="Enter state"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pinCode">{t('Pin Code')}</Label>
                      <Input
                        id="pinCode"
                        value={address.pinCode}
                        onChange={(e) => setAddress(prev => ({ ...prev, pinCode: e.target.value }))}
                        placeholder="Enter pin code"
                        maxLength={6}
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSaveAddress} disabled={isUpdating}>
                      <Save className="mr-1 h-4 w-4" />
                      {isUpdating ? t('Saving...') : t('Save Address')}
                    </Button>
                    <Button variant="outline" onClick={handleCancelAddressEdit} disabled={isUpdating}>
                      <X className="mr-1 h-4 w-4" />
                      {t('Cancel')}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {address.street || address.city || address.state || address.pinCode ? (
                    <div className="bg-muted/50 p-6 rounded-lg space-y-2">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium">{address.street || "Street address not provided"}</p>
                          <p className="text-muted-foreground">
                            {address.city || "City"}, {address.state || "State"} - {address.pinCode || "Pin code"}
                          </p>
                          <p className="text-muted-foreground text-sm">{address.country}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <MapPin className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <p className="text-muted-foreground mb-4">
                        {t('No delivery address saved. Add your address for faster checkout.')}
                      </p>
                      <Button variant="outline" onClick={() => setIsEditingAddress(true)}>
                        <MapPin className="mr-2 h-4 w-4" />
                        {t('Add Address')}
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Package className="mr-2 h-5 w-5" />
                {t('Order History')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {orderHistory.length > 0 ? (
                <div className="space-y-4">
                  {orderHistory.map((order) => (
                    <div key={order.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium">Order #{order.id}</div>
                        <Badge
                          variant={order.status === 'Delivered' ? 'default' : 'secondary'}
                          className={order.statusColor === 'green' ? 'bg-green-500' : 'bg-yellow-500'}
                        >
                          {order.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground mb-2">
                        {new Date(order.date).toLocaleDateString()}
                      </div>
                      <div className="text-sm mb-2">
                        <span className="font-medium">{t('Items')}:</span> {order.items.join(', ')}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {t('Total')}: ₹{order.total.toLocaleString()}
                        </span>
                        <Button variant="outline" size="sm">
                          {t('View Details')}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">{t('No orders yet')}</p>
                  <Button className="mt-4" onClick={() => navigate('/categories')}>
                    {t('Start Shopping')}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Account;


