import { useCart } from '@/context/CartContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Trash2, Plus, Minus, ShoppingBag, IndianRupee } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const { t } = useTranslation();

  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handlePayment = () => {
    // This would normally integrate with a payment gateway
    alert(`Payment of ₹${totalPrice.toLocaleString()} for ${totalItems} items will be processed. This is a demo - payment integration would be added here.`);
    clearCart(); // Clear cart after successful payment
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
              {cartItems.length === 0
                ? t('Your cart is currently empty. Start adding some amazing crafts!')
                : `${totalItems} ${totalItems === 1 ? t('item') : t('items')} in your cart`
              }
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
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-1">
                            <span>{t('Quantity')}: {item.quantity}</span>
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
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            {t('Remove')}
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
                      <Button className="w-full btn-heritage" onClick={handlePayment}>
                        {t('Proceed to Payment')}
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={clearCart}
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
