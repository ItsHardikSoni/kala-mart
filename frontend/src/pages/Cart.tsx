import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Plus, Minus, ShoppingBag, IndianRupee, AlertTriangle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, isLoading, refreshCart } = useCart();
  const { profile } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [updatingItem, setUpdatingItem] = useState<string | null>(null);
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false);

  // Check if user has complete delivery address
  const hasCompleteAddress = () => {
    return profile?.address?.street &&
           profile?.address?.city &&
           profile?.address?.state &&
           profile?.address?.pinCode;
  };

  // Handle payment button click - check address first
  const handlePaymentClick = () => {
    if (!hasCompleteAddress()) {
      setIsAddressDialogOpen(true);
      return;
    }

    // Pre-populate delivery info with user's saved address
    if (profile) {
      setDeliveryInfo({
        name: profile.name || '',
        email: profile.email || '',
        phone: profile.phone || '',
        address: profile.address?.street || '',
        city: profile.address?.city || '',
        state: profile.address?.state || '',
        pinCode: profile.address?.pinCode || ''
      });
    }

    setIsPaymentDialogOpen(true);
  };
  const [deliveryInfo, setDeliveryInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pinCode: ''
  });

  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleQuantityChange = async (id: string, newQuantity: number) => {
    if (newQuantity >= 1) {
      setUpdatingItem(id);
      try {
        await updateQuantity(id, newQuantity);
      } catch (error) {
        console.error('Error updating quantity:', error);
      } finally {
        setUpdatingItem(null);
      }
    }
  };

  const handleRemoveFromCart = async (id: string) => {
    setUpdatingItem(id);
    try {
      await removeFromCart(id);
    } catch (error) {
      console.error('Error removing item from cart:', error);
    } finally {
      setUpdatingItem(null);
    }
  };

  const handlePayment = () => {
    setIsPaymentDialogOpen(true);
  };

  const handleConfirmPayment = async () => {
    // Validate delivery info
    if (!deliveryInfo.name || !deliveryInfo.email || !deliveryInfo.phone || !deliveryInfo.address || !deliveryInfo.city || !deliveryInfo.state || !deliveryInfo.pinCode) {
      alert('Please fill in all delivery information fields.');
      return;
    }

    // This would normally integrate with a payment gateway
    alert(`Order confirmed!\n\nDelivery Details:\nName: ${deliveryInfo.name}\nEmail: ${deliveryInfo.email}\nPhone: ${deliveryInfo.phone}\nAddress: ${deliveryInfo.address}, ${deliveryInfo.city}, ${deliveryInfo.state} - ${deliveryInfo.pinCode}\n\nPayment of ₹${totalPrice.toLocaleString()} for ${totalItems} items will be processed. This is a demo - payment integration would be added here.`);
    setIsPaymentDialogOpen(false);
    await clearCart(); // Clear cart after successful payment
  };

  const handleClearCart = async () => {
    try {
      await clearCart();
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setDeliveryInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div>
      <Header />
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">
              {t('Shopping Cart')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('Your Cart')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2"></div>
                  {t('Loading cart...')}
                </span>
              ) : cartItems.length === 0 ? (
                t('Your cart is currently empty. Start adding some amazing crafts!')
              ) : (
                `${totalItems} ${totalItems === 1 ? t('item') : t('items')} in your cart`
              )}
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="mx-auto h-24 w-24 text-muted-foreground mb-4" />
              <p className="text-xl text-muted-foreground mb-8">
                {t('Your cart is empty')}
              </p>
              <Button className="btn-heritage" asChild>
                <a href="/categories">
                  {t('Browse Categories')}
                </a>
              </Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        {/* Product Image */}
                        <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                            </div>
                          )}
                        </div>

                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                            <span>{t('Quantity')}:</span>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                disabled={updatingItem === item.id || item.quantity <= 1}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center">
                                {updatingItem === item.id ? (
                                  <div className="animate-spin rounded-full h-3 w-3 border-b border-primary mx-auto"></div>
                                ) : (
                                  item.quantity
                                )}
                              </span>
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                disabled={updatingItem === item.id}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            <span>•</span>
                            <div className="flex items-center">
                              <IndianRupee className="h-3 w-3" />
                              {item.price.toLocaleString()} {t('each')}
                            </div>
                          </div>
                          {(item.category || item.region) && (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              {item.category && <span>{item.category}</span>}
                              {item.category && item.region && <span>•</span>}
                              {item.region && <span>{item.region}</span>}
                            </div>
                          )}
                        </div>

                        <div className="text-right">
                          <div className="flex items-center text-lg font-bold text-primary mb-2">
                            <IndianRupee className="h-4 w-4" />
                            {(item.price * item.quantity).toLocaleString()}
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRemoveFromCart(item.id)}
                            disabled={updatingItem === item.id}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            {updatingItem === item.id ? t('Removing...') : t('Remove')}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-4">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <ShoppingBag className="mr-2 h-5 w-5" />
                      {t('Order Summary')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span>{t('Subtotal')} ({totalItems} {totalItems === 1 ? t('item') : t('items')}):</span>
                      <div className="flex items-center font-semibold">
                        <IndianRupee className="h-4 w-4" />
                        {totalPrice.toLocaleString()}
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span>{t('Shipping')}:</span>
                      <span className="text-green-600">{t('Free')}</span>
                    </div>

                    <Separator />

                    <div className="flex justify-between text-lg font-bold">
                      <span>{t('Total')}:</span>
                      <div className="flex items-center text-primary">
                        <IndianRupee className="h-5 w-5" />
                        {totalPrice.toLocaleString()}
                      </div>
                    </div>

                    <div className="space-y-2 pt-4">
                      {/* Address Required Dialog */}
                      <Dialog open={isAddressDialogOpen} onOpenChange={setIsAddressDialogOpen}>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <AlertTriangle className="h-5 w-5 text-orange-500" />
                              {t('Delivery Address Required')}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="py-4">
                            <p className="text-muted-foreground mb-4">
                              {t('You need to add your delivery address before placing an order. Please update your profile with complete address information.')}
                            </p>
                            <div className="flex justify-end gap-2">
                              <Button variant="outline" onClick={() => setIsAddressDialogOpen(false)}>
                                {t('Cancel')}
                              </Button>
                              <Button onClick={() => navigate('/account')} className="btn-heritage">
                                {t('Add Address')}
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      {/* Payment Dialog */}
                      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
                        <Button onClick={handlePaymentClick} className="w-full btn-heritage">
                          {t('Proceed to Payment')}
                        </Button>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle>{t('Delivery Information')}</DialogTitle>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="name">{t('Full Name')}</Label>
                                <Input
                                  id="name"
                                  value={deliveryInfo.name}
                                  onChange={(e) => handleInputChange('name', e.target.value)}
                                  placeholder="Enter your full name"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="email">{t('Email')}</Label>
                                <Input
                                  id="email"
                                  type="email"
                                  value={deliveryInfo.email}
                                  onChange={(e) => handleInputChange('email', e.target.value)}
                                  placeholder="Enter your email"
                                />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="phone">{t('Phone Number')}</Label>
                              <Input
                                id="phone"
                                value={deliveryInfo.phone}
                                onChange={(e) => handleInputChange('phone', e.target.value)}
                                placeholder="Enter your phone number"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="address">{t('Address')}</Label>
                              <Input
                                id="address"
                                value={deliveryInfo.address}
                                onChange={(e) => handleInputChange('address', e.target.value)}
                                placeholder="Enter your full address"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="city">{t('City')}</Label>
                                <Input
                                  id="city"
                                  value={deliveryInfo.city}
                                  onChange={(e) => handleInputChange('city', e.target.value)}
                                  placeholder="Enter city"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="state">{t('State')}</Label>
                                <Select value={deliveryInfo.state} onValueChange={(value) => handleInputChange('state', value)}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select state" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="andhra-pradesh">Andhra Pradesh</SelectItem>
                                    <SelectItem value="arunachal-pradesh">Arunachal Pradesh</SelectItem>
                                    <SelectItem value="assam">Assam</SelectItem>
                                    <SelectItem value="bihar">Bihar</SelectItem>
                                    <SelectItem value="chhattisgarh">Chhattisgarh</SelectItem>
                                    <SelectItem value="goa">Goa</SelectItem>
                                    <SelectItem value="gujarat">Gujarat</SelectItem>
                                    <SelectItem value="haryana">Haryana</SelectItem>
                                    <SelectItem value="himachal-pradesh">Himachal Pradesh</SelectItem>
                                    <SelectItem value="jharkhand">Jharkhand</SelectItem>
                                    <SelectItem value="karnataka">Karnataka</SelectItem>
                                    <SelectItem value="kerala">Kerala</SelectItem>
                                    <SelectItem value="madhya-pradesh">Madhya Pradesh</SelectItem>
                                    <SelectItem value="maharashtra">Maharashtra</SelectItem>
                                    <SelectItem value="manipur">Manipur</SelectItem>
                                    <SelectItem value="meghalaya">Meghalaya</SelectItem>
                                    <SelectItem value="mizoram">Mizoram</SelectItem>
                                    <SelectItem value="nagaland">Nagaland</SelectItem>
                                    <SelectItem value="odisha">Odisha</SelectItem>
                                    <SelectItem value="punjab">Punjab</SelectItem>
                                    <SelectItem value="rajasthan">Rajasthan</SelectItem>
                                    <SelectItem value="sikkim">Sikkim</SelectItem>
                                    <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                                    <SelectItem value="telangana">Telangana</SelectItem>
                                    <SelectItem value="tripura">Tripura</SelectItem>
                                    <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                                    <SelectItem value="uttarakhand">Uttarakhand</SelectItem>
                                    <SelectItem value="west-bengal">West Bengal</SelectItem>
                                    <SelectItem value="delhi">Delhi</SelectItem>
                                    <SelectItem value="jammu-kashmir">Jammu & Kashmir</SelectItem>
                                    <SelectItem value="ladakh">Ladakh</SelectItem>
                                    <SelectItem value="puducherry">Puducherry</SelectItem>
                                    <SelectItem value="chandigarh">Chandigarh</SelectItem>
                                    <SelectItem value="andaman-nicobar">Andaman & Nicobar Islands</SelectItem>
                                    <SelectItem value="dadra-nagar-haveli">Dadra & Nagar Haveli</SelectItem>
                                    <SelectItem value="daman-diu">Daman & Diu</SelectItem>
                                    <SelectItem value="lakshadweep">Lakshadweep</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="pinCode">{t('Pin Code')}</Label>
                              <Input
                                id="pinCode"
                                value={deliveryInfo.pinCode}
                                onChange={(e) => handleInputChange('pinCode', e.target.value)}
                                placeholder="Enter pin code"
                                maxLength={6}
                              />
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
                              {t('Cancel')}
                            </Button>
                            <Button onClick={handleConfirmPayment} className="btn-heritage">
                              {t('Confirm Payment')}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={handleClearCart}
                      >
                        {t('Clear Cart')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Cart;
