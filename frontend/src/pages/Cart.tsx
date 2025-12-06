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
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Trash2, Plus, Minus, ShoppingBag, IndianRupee, AlertTriangle, CreditCard, Truck } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/supabaseClient';

/*
 * SECURITY WARNING:
 * This code contains a live Razorpay key in the frontend.
 * For production applications, API keys should NEVER be exposed in client-side code.
 * Instead, implement payment processing through your backend server.
 *
 * Proper Implementation:
 * 1. Move Razorpay key to your backend server
 * 2. Create API endpoints for payment creation and verification
 * 3. Use server-side rendering or API calls for payment processing
 * 4. Store sensitive keys as environment variables on the server
 *
 * Current setup is for demonstration purposes only.
 */

// Razorpay type declarations
interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayErrorResponse {
  error: {
    code: string;
    description: string;
    source: string;
    step: string;
    reason: string;
  };
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  handler: (response: RazorpayResponse) => void;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme?: {
    color?: string;
  };
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => {
      open: () => void;
      on: (event: string, handler: (response: RazorpayErrorResponse | RazorpayResponse) => void) => void;
    };
  }
}

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, isLoading, refreshCart, cartError } = useCart();
  const { profile } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [isDeliveryDialogOpen, setIsDeliveryDialogOpen] = useState(false);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [updatingItem, setUpdatingItem] = useState<string | null>(null);
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false);
  const [paymentType, setPaymentType] = useState<'cod' | 'online'>('cod');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Check if user has complete delivery address
  const hasCompleteAddress = () => {
    return profile?.address?.street &&
           profile?.address?.city &&
           profile?.address?.state &&
           profile?.address?.pinCode;
  };

  // Handle proceed to payment button click
  const handleProceedToPayment = () => {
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
    setIsDeliveryDialogOpen(true);
  };

  // Handle delivery info submission and proceed to payment
  const handleDeliverySubmit = () => {
    // Validate delivery info
    if (!deliveryInfo.name || !deliveryInfo.email || !deliveryInfo.phone || !deliveryInfo.address || !deliveryInfo.city || !deliveryInfo.state || !deliveryInfo.pinCode) {
      alert('Please fill in all delivery information fields.');
      return;
    }

    // Close delivery dialog and open payment dialog
    setIsDeliveryDialogOpen(false);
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

  // Load Razorpay script
  useEffect(() => {
    const loadRazorpay = () => {
      if (!window.Razorpay) {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        script.onload = () => {
          console.log('Razorpay SDK loaded successfully');
        };
        script.onerror = () => {
          console.error('Failed to load Razorpay SDK');
        };
        document.body.appendChild(script);
      }
    };

    loadRazorpay();
  }, []);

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
    // Validate cart is not empty
    if (cartItems.length === 0) {
      alert('Your cart is empty. Please add items before placing an order.');
      return;
    }

    // Validate user authentication
    if (!profile?.id) {
      alert('You must be logged in to place an order. Please log in and try again.');
      return;
    }

    // Validate delivery info
    if (!deliveryInfo.name || !deliveryInfo.email || !deliveryInfo.phone || !deliveryInfo.address || !deliveryInfo.city || !deliveryInfo.state || !deliveryInfo.pinCode) {
      alert('Please fill in all delivery information fields.');
      return;
    }

    setIsProcessingPayment(true);

    try {
      console.log('Starting payment process with type:', paymentType);
      console.log('Cart items:', cartItems.length, 'items');
      console.log('Total price:', totalPrice);

      if (paymentType === 'online') {
        // Handle Razorpay payment
        console.log('Processing online payment...');
        await handleRazorpayPayment();
      } else {
        // Handle COD - directly create order
        console.log('Processing COD order...');
        await createOrder();
      }

      // Success message
      const paymentMessage = paymentType === 'cod'
        ? 'Cash on Delivery'
        : `Online Payment (Razorpay)`;

      alert(`🎉 Order confirmed successfully!\n\nPayment Type: ${paymentMessage}\nDelivery Details:\nName: ${deliveryInfo.name}\nEmail: ${deliveryInfo.email}\nPhone: ${deliveryInfo.phone}\nAddress: ${deliveryInfo.address}, ${deliveryInfo.city}, ${deliveryInfo.state} - ${deliveryInfo.pinCode}\n\nTotal: ₹${totalPrice.toLocaleString()} for ${totalItems} items\n\nThank you for shopping with KalaMitra!`);

      console.log('Order completed successfully:', {
        paymentType,
        totalAmount: totalPrice,
        itemCount: totalItems,
        deliveryInfo
      });

      setIsPaymentDialogOpen(false);
      await clearCart(); // Clear cart after successful order

      // Redirect to home or order confirmation page
      navigate('/');

    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleClearCart = async () => {
    try {
      await clearCart();
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  // Create order in database
  const createOrder = async (paymentDetails?: {
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    razorpaySignature?: string;
  }) => {
    try {
      // Validate user authentication
      if (!profile?.id) {
        throw new Error('User not authenticated. Please log in to place an order.');
      }

      // Validate cart is not empty
      if (cartItems.length === 0) {
        throw new Error('Cart is empty. Cannot create order.');
      }

      console.log('Creating order for user:', profile.id);
      console.log('Payment type:', paymentType);
      console.log('Payment details:', paymentDetails);

      // Generate order number
      const now = new Date();
      const orderNumber = `ORD-${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

      console.log('Generated order number:', orderNumber);

      const orderData = {
        order_number: orderNumber,
        user_id: profile.id, // Use profile.id directly (not optional)
        total_amount: totalPrice,
        payment_type: paymentType,
        payment_status: paymentType === 'cod' ? 'pending' : (paymentDetails ? 'completed' : 'pending'),
        delivery_name: deliveryInfo.name,
        delivery_email: deliveryInfo.email,
        delivery_phone: deliveryInfo.phone,
        delivery_address: deliveryInfo.address,
        delivery_city: deliveryInfo.city,
        delivery_state: deliveryInfo.state,
        delivery_pincode: deliveryInfo.pinCode,
        order_items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          category: item.category,
          region: item.region
        })),
        razorpay_order_id: paymentDetails?.razorpayOrderId,
        razorpay_payment_id: paymentDetails?.razorpayPaymentId,
        razorpay_signature: paymentDetails?.razorpaySignature
      };

      console.log('Order data:', orderData);

      const { data, error } = await supabase
        .from('orders')
        .insert([orderData])
        .select()
        .single();

      if (error) {
        console.error('Supabase error creating order:', error);
        throw error;
      }

      console.log('Order created successfully:', data);
      return data;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  };

  // Handle Razorpay payment
  const handleRazorpayPayment = () => {
    return new Promise((resolve, reject) => {
      if (!window.Razorpay) {
        console.error('Razorpay SDK not loaded');
        alert('Razorpay SDK not loaded. Please refresh the page and try again.');
        reject(new Error('Razorpay SDK not loaded'));
        return;
      }

      console.log('Initializing Razorpay payment...');

      // Validate payment details
      if (totalPrice <= 0) {
        throw new Error('Invalid payment amount');
      }

      if (cartItems.length === 0) {
        throw new Error('No items in cart');
      }

      const options = {
        // key: 'rzp_live_RnvBQkUukwBxhi', // Razorpay Live Key ID - For production use, move to backend
        key: 'rzp_test_RnvXIbng3PnFVJ', // Razorpay Test Key ID - For testing purposes
        amount: Math.round(totalPrice * 100), // Amount in paisa (ensure integer)
        currency: 'INR',
        name: 'KalaMitra Bazaar',
        description: `Order Payment - ${totalItems} items`,
        order_id: undefined, // Let Razorpay generate order ID
        handler: async function (response: RazorpayResponse) {
          try {
            console.log('Razorpay payment successful:', response);

            // Validate payment response
            if (!response.razorpay_payment_id) {
              throw new Error('Payment ID missing from response');
            }

            // Create order with payment details
            const order = await createOrder({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature
            });

            console.log('Order created successfully:', order);
            resolve(order);
          } catch (error) {
            console.error('Error processing payment:', error);
            reject(error);
          }
        },
        modal: {
          ondismiss: function() {
            console.log('Payment modal dismissed by user');
          }
        },
        prefill: {
          name: deliveryInfo.name,
          email: deliveryInfo.email,
          contact: deliveryInfo.phone
        },
        theme: {
          color: '#2563eb'
        }
      };

      const rzp = new window.Razorpay(options);

      rzp.on('payment.failed', function (response: RazorpayErrorResponse) {
        console.error('Payment failed:', response);
        alert('Payment failed. Please try again.');
        reject(new Error('Payment failed: ' + response.error.description));
      });

      try {
        rzp.open();
        console.log('Razorpay modal opened successfully');
      } catch (error) {
        console.error('Error opening Razorpay modal:', error);
        reject(new Error('Failed to open payment modal'));
      }
    });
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

          {/* Cart Error Display */}
          {cartError && (
            <div className="mb-6">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  {cartError}
                </AlertDescription>
              </Alert>
            </div>
          )}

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

                    {/* Proceed to Checkout Button */}
                    <Button
                      onClick={handleProceedToPayment}
                      className="w-full btn-heritage mt-6"
                      size="lg"
                    >
                      {t('Proceed to Checkout')}
                    </Button>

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

                      {/* Delivery Information Dialog */}
                      <Dialog open={isDeliveryDialogOpen} onOpenChange={setIsDeliveryDialogOpen}>
                        <DialogContent className="sm:max-w-lg">
                          <DialogHeader>
                            <DialogTitle>{t('Delivery Information')}</DialogTitle>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="delivery-name">{t('Full Name')}</Label>
                                <Input
                                  id="delivery-name"
                                  value={deliveryInfo.name}
                                  onChange={(e) => handleInputChange('name', e.target.value)}
                                  placeholder="Enter your full name"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="delivery-email">{t('Email')}</Label>
                                <Input
                                  id="delivery-email"
                                  type="email"
                                  value={deliveryInfo.email}
                                  onChange={(e) => handleInputChange('email', e.target.value)}
                                  placeholder="Enter your email"
                                />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="delivery-phone">{t('Phone Number')}</Label>
                              <Input
                                id="delivery-phone"
                                value={deliveryInfo.phone}
                                onChange={(e) => handleInputChange('phone', e.target.value)}
                                placeholder="Enter your phone number"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="delivery-address">{t('Address')}</Label>
                              <Input
                                id="delivery-address"
                                value={deliveryInfo.address}
                                onChange={(e) => handleInputChange('address', e.target.value)}
                                placeholder="Enter your full address"
                              />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="delivery-city">{t('City')}</Label>
                                <Input
                                  id="delivery-city"
                                  value={deliveryInfo.city}
                                  onChange={(e) => handleInputChange('city', e.target.value)}
                                  placeholder="City"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="delivery-state">{t('State')}</Label>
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
                              <div className="space-y-2">
                                <Label htmlFor="delivery-pinCode">{t('Pin Code')}</Label>
                                <Input
                                  id="delivery-pinCode"
                                  value={deliveryInfo.pinCode}
                                  onChange={(e) => handleInputChange('pinCode', e.target.value)}
                                  placeholder="Pin code"
                                  maxLength={6}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setIsDeliveryDialogOpen(false)}>
                              {t('Cancel')}
                            </Button>
                            <Button onClick={handleDeliverySubmit} className="btn-heritage">
                              {t('Continue to Payment')}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>

                      {/* Payment Method Dialog */}
                      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle>{t('Payment Method')}</DialogTitle>
                          </DialogHeader>
                          <div className="grid gap-4 py-4">
                            {/* Order Summary */}
                            <div className="bg-muted/50 rounded-lg p-4">
                              <h3 className="font-semibold mb-2">{t('Order Summary')}</h3>
                              <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>{t('Items')} ({totalItems}):</span>
                                  <span>₹{totalPrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>{t('Shipping')}:</span>
                                  <span className="text-green-600">{t('Free')}</span>
                                </div>
                                <Separator className="my-2" />
                                <div className="flex justify-between font-semibold">
                                  <span>{t('Total')}:</span>
                                  <span>₹{totalPrice.toLocaleString()}</span>
                                </div>
                              </div>
                            </div>

                            {/* Delivery Info Summary */}
                            <div className="bg-muted/50 rounded-lg p-4">
                              <h3 className="font-semibold mb-2">{t('Delivery Address')}</h3>
                              <div className="text-sm text-muted-foreground">
                                <p className="font-medium text-foreground">{deliveryInfo.name}</p>
                                <p>{deliveryInfo.address}</p>
                                <p>{deliveryInfo.city}, {deliveryInfo.state} - {deliveryInfo.pinCode}</p>
                                <p>{deliveryInfo.phone} | {deliveryInfo.email}</p>
                              </div>
                            </div>
                            {/* Payment Type Selection */}
                            <div className="space-y-3">
                              <Label className="text-base font-semibold">{t('Payment Method')}</Label>
                              <div className="grid grid-cols-2 gap-3">
                                <div
                                  className={`border rounded-lg p-3 cursor-pointer transition-all ${
                                    paymentType === 'cod'
                                      ? 'border-primary bg-primary/5'
                                      : 'border-border hover:border-primary/50'
                                  }`}
                                  onClick={() => setPaymentType('cod')}
                                >
                                  <div className="flex items-center gap-2">
                                    <Truck className="h-5 w-5 text-primary" />
                                    <div>
                                      <p className="font-medium">{t('Cash on Delivery')}</p>
                                      <p className="text-sm text-muted-foreground">{t('Pay when you receive')}</p>
                                    </div>
                                  </div>
                                </div>
                                <div
                                  className={`border rounded-lg p-3 cursor-pointer transition-all ${
                                    paymentType === 'online'
                                      ? 'border-primary bg-primary/5'
                                      : 'border-border hover:border-primary/50'
                                  }`}
                                  onClick={() => setPaymentType('online')}
                                >
                                  <div className="flex items-center gap-2">
                                    <CreditCard className="h-5 w-5 text-primary" />
                                    <div>
                                      <p className="font-medium">{t('Online Payment')}</p>
                                      <p className="text-sm text-muted-foreground">{t('Secure payment via Razorpay')}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
                              {t('Back')}
                            </Button>
                            <Button onClick={handleConfirmPayment} className="btn-heritage" disabled={isProcessingPayment}>
                              {isProcessingPayment ? (
                                <span className="flex items-center gap-2">
                                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                  {t('Processing...')}
                                </span>
                              ) : (
                                paymentType === 'cod' ? t('Place Order') : t('Pay Now')
                              )}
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
