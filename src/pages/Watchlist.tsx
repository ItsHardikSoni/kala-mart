import React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, MapPin, Star, ShoppingBag, IndianRupee, Trash2 } from 'lucide-react';
import { useWatchlist } from '@/context/WatchlistContext';
import { useCart } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  region: string;
}

const Watchlist = () => {
  const { watchlistItems, removeFromWatchlist, clearWatchlist, isLoading, refreshWatchlist } = useWatchlist();
  const { addToCart } = useCart();
  const { t } = useTranslation();

  const [updatingItem, setUpdatingItem] = React.useState<string | null>(null);

  const handleAddToCart = async (product: Product) => {
    setUpdatingItem(product.id);
    try {
      await addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
        category: product.category,
        region: product.region
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setUpdatingItem(null);
    }
  };

  const handleRemoveFromWatchlist = async (id: string) => {
    setUpdatingItem(id);
    try {
      await removeFromWatchlist(id);
    } catch (error) {
      console.error('Error removing from watchlist:', error);
    } finally {
      setUpdatingItem(null);
    }
  };

  const handleClearWatchlist = async () => {
    try {
      await clearWatchlist();
    } catch (error) {
      console.error('Error clearing watchlist:', error);
    }
  };

  return (
    <div>
      <Header />
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">
              {t('My Watchlist')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('Saved Items')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2"></div>
                  {t('Loading watchlist...')}
                </span>
              ) : watchlistItems.length === 0 ? (
                t('Your watchlist is currently empty. Start adding items you love!')
              ) : (
                `${watchlistItems.length} ${watchlistItems.length === 1 ? t('item') : t('items')} in your watchlist`
              )}
            </p>
          </div>

          {watchlistItems.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="mx-auto h-24 w-24 text-muted-foreground mb-4" />
              <p className="text-xl text-muted-foreground mb-8">
                {t('Your watchlist is empty')}
              </p>
              <Button className="btn-heritage" asChild>
                <a href="/categories">
                  {t('Browse Categories')}
                </a>
              </Button>
            </div>
          ) : (
            <>
              {/* Watchlist Items Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {watchlistItems.map((item) => (
                  <Card key={item.id} className="product-card group overflow-hidden">
                    <CardHeader className="p-0">
                      <div className="relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                        {/* Rating */}
                        <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center">
                          <Star className="h-3 w-3 text-gold fill-current mr-1" />
                          <span className="text-sm font-medium">{item.rating}</span>
                        </div>

                        {/* Remove from Watchlist Button */}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm hover:bg-card/95 p-2"
                          onClick={() => handleRemoveFromWatchlist(item.id)}
                          disabled={updatingItem === item.id}
                        >
                          <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                        </Button>
                      </div>
                    </CardHeader>

                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-xs">
                          <MapPin className="h-3 w-3 mr-1" />
                          {item.region}
                        </Badge>
                        <div className="flex items-center text-lg font-bold text-primary">
                          <IndianRupee className="h-4 w-4" />
                          {item.price.toLocaleString()}
                        </div>
                      </div>

                      <CardTitle className="text-xl font-noto mb-3 group-hover:text-primary transition-colors">
                        {item.name}
                      </CardTitle>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                        {item.description}
                      </p>

                      <div className="flex gap-2">
                        <Button
                          className="flex-1 btn-heritage"
                          onClick={() => handleAddToCart(item)}
                          disabled={updatingItem === item.id}
                        >
                          <ShoppingBag className="mr-2 h-4 w-4" />
                          {updatingItem === item.id ? t('Adding...') : t('Add to Cart')}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRemoveFromWatchlist(item.id)}
                          disabled={updatingItem === item.id}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Actions */}
              <div className="flex justify-center gap-4">
                <Button
                  variant="outline"
                  onClick={handleClearWatchlist}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  {t('Clear Watchlist')}
                </Button>
                <Button className="btn-heritage" asChild>
                  <Link to="/categories">
                    {t('Continue Shopping')}
                  </Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Watchlist;