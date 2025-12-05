import { useParams, Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Star, ArrowLeft, ShoppingCart, Heart, IndianRupee } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWatchlist } from '@/context/WatchlistContext';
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

// Sample products data for each category
const productsData = {
  "madhubani-paintings": [
    {
      id: "mp1",
      name: "Traditional Madhubani Wall Art",
      description: "Hand-painted Mithila art depicting traditional motifs and patterns. Perfect for home decor and cultural enthusiasts.",
      price: 2500,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
      rating: 4.9,
      category: "Madhubani Paintings",
      region: "Bihar"
    },
    {
      id: "mp2",
      name: "Madhubani Canvas Painting",
      description: "Beautiful canvas artwork featuring intricate Madhubani patterns. Ideal for modern homes with traditional touch.",
      price: 3200,
      image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=400",
      rating: 4.8,
      category: "Madhubani Paintings",
      region: "Bihar"
    },
    {
      id: "mp3",
      name: "Miniature Madhubani Set",
      description: "Set of 3 miniature Madhubani paintings showcasing different traditional themes. Perfect gift item.",
      price: 1800,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
      rating: 4.7,
      category: "Madhubani Paintings",
      region: "Bihar"
    }
  ],
  "banarasi-sarees": [
    {
      id: "bs1",
      name: "Gold Zari Banarasi Saree",
      description: "Luxurious silk saree with intricate gold zari work. Traditional Banarasi craftsmanship at its finest.",
      price: 8500,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
      rating: 4.9,
      category: "Banarasi Sarees",
      region: "Uttar Pradesh"
    },
    {
      id: "bs2",
      name: "Silver Zari Banarasi Saree",
      description: "Elegant silver zari work on pure silk. Perfect for weddings and special occasions.",
      price: 7200,
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400",
      rating: 4.8,
      category: "Banarasi Sarees",
      region: "Uttar Pradesh"
    },
    {
      id: "bs3",
      name: "Traditional Banarasi Silk",
      description: "Classic Banarasi saree with traditional motifs. Timeless elegance and superior quality.",
      price: 6500,
      image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400",
      rating: 4.9,
      category: "Banarasi Sarees",
      region: "Uttar Pradesh"
    }
  ],
  "channapatna-toys": [
    {
      id: "ct1",
      name: "Wooden Elephant Toy",
      description: "Handcrafted wooden elephant toy with natural vegetable dyes. Safe and eco-friendly for children.",
      price: 450,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
      rating: 4.7,
      category: "Channapatna Toys",
      region: "Karnataka"
    },
    {
      id: "ct2",
      name: "Traditional Doll Set",
      description: "Set of traditional wooden dolls with vibrant natural colors. Perfect for cultural education.",
      price: 680,
      image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400",
      rating: 4.6,
      category: "Channapatna Toys",
      region: "Karnataka"
    },
    {
      id: "ct3",
      name: "Wooden Car Toy",
      description: "Classic wooden car toy handcrafted with precision. Encourages imaginative play in children.",
      price: 520,
      image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400",
      rating: 4.8,
      category: "Channapatna Toys",
      region: "Karnataka"
    }
  ],
  "kashmiri-carpets": [
    {
      id: "kc1",
      name: "Persian Design Carpet",
      description: "Hand-knotted wool carpet with Persian floral patterns. Premium quality and durability.",
      price: 12500,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      rating: 4.9,
      category: "Kashmiri Carpets",
      region: "Jammu & Kashmir"
    },
    {
      id: "kc2",
      name: "Silk Kashmiri Carpet",
      description: "Luxurious silk carpet with intricate Kashmiri designs. Perfect for living rooms and bedrooms.",
      price: 18500,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
      rating: 4.8,
      category: "Kashmiri Carpets",
      region: "Jammu & Kashmir"
    },
    {
      id: "kc3",
      name: "Geometric Pattern Rug",
      description: "Modern geometric patterns in traditional Kashmiri craftsmanship. Contemporary yet authentic.",
      price: 9800,
      image: "https://images.unsplash.com/photo-1549497538-303791108f95?w=400",
      rating: 4.7,
      category: "Kashmiri Carpets",
      region: "Jammu & Kashmir"
    }
  ],
  "blue-pottery": [
    {
      id: "bp1",
      name: "Blue Pottery Vase",
      description: "Handcrafted ceramic vase with traditional blue glaze. Perfect centerpiece for home decor.",
      price: 1200,
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68dc2?w=400",
      rating: 4.6,
      category: "Blue Pottery",
      region: "Rajasthan"
    },
    {
      id: "bp2",
      name: "Blue Pottery Plate Set",
      description: "Set of 4 decorative plates with intricate blue designs. Ideal for wall decoration.",
      price: 2800,
      image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=400",
      rating: 4.8,
      category: "Blue Pottery",
      region: "Rajasthan"
    },
    {
      id: "bp3",
      name: "Traditional Blue Jug",
      description: "Authentic blue pottery water jug with traditional motifs. Functional and beautiful.",
      price: 1600,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
      rating: 4.7,
      category: "Blue Pottery",
      region: "Rajasthan"
    }
  ],
  "kantha-embroidery": [
    {
      id: "ke1",
      name: "Kantha Quilt",
      description: "Traditional kantha quilt with running stitch embroidery. Soft, warm, and beautifully crafted.",
      price: 4200,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
      rating: 4.8,
      category: "Kantha Embroidery",
      region: "West Bengal"
    },
    {
      id: "ke2",
      name: "Kantha Saree",
      description: "Hand-embroidered kantha saree with traditional motifs. Perfect blend of comfort and elegance.",
      price: 5800,
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400",
      rating: 4.9,
      category: "Kantha Embroidery",
      region: "West Bengal"
    },
    {
      id: "ke3",
      name: "Kantha Cushion Covers",
      description: "Set of 2 kantha embroidered cushion covers. Add traditional charm to your living space.",
      price: 1400,
      image: "https://images.unsplash.com/photo-1549497538-303791108f95?w=400",
      rating: 4.7,
      category: "Kantha Embroidery",
      region: "West Bengal"
    }
  ]
};

const Products = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const { addToCart } = useCart();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const { t } = useTranslation();

  const products = categoryName ? productsData[categoryName as keyof typeof productsData] : [];
  const categoryTitle = products?.[0]?.category || 'Products';

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      category: product.category,
      region: product.region
    });
  };

  const toggleWatchlist = (product: Product) => {
    if (isInWatchlist(product.id)) {
      removeFromWatchlist(product.id);
    } else {
      addToWatchlist(product);
    }
  };

  if (!products) {
    return (
      <div>
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Products Not Found</h1>
          <p className="text-muted-foreground">The products you're looking for don't exist.</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Button variant="ghost" className="mb-8" asChild>
            <Link to={`/categories/${categoryName}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to {categoryTitle}
            </Link>
          </Button>

          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">
              {t('Products')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {categoryTitle} {t('Collection')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('Discover authentic handcrafted products from skilled artisans')}
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="product-card group overflow-hidden">
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                    {/* Rating */}
                    <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center">
                      <Star className="h-3 w-3 text-gold fill-current mr-1" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>

                        {/* Watchlist Button */}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm hover:bg-card/95 p-2"
                          onClick={() => toggleWatchlist(product)}
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              isInWatchlist(product.id)
                                ? 'fill-red-500 text-red-500'
                                : 'text-white'
                            }`}
                          />
                        </Button>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      <MapPin className="h-3 w-3 mr-1" />
                      {product.region}
                    </Badge>
                    <div className="flex items-center text-lg font-bold text-primary">
                      <IndianRupee className="h-4 w-4" />
                      {product.price.toLocaleString()}
                    </div>
                  </div>

                  <CardTitle className="text-xl font-noto mb-3 group-hover:text-primary transition-colors">
                    {product.name}
                  </CardTitle>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {product.description}
                  </p>
                </CardContent>

                <CardFooter className="p-6 pt-0">
                  <Button
                    className="w-full btn-heritage"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {t('Add to Cart')}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Products;