import { Badge } from '@/components/ui/badge';
import { MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { useTranslation } from 'react-i18next';

const Categories = () => {
  const { t } = useTranslation();

  const categories = [
    {
      id: 1,
      name: "Madhubani Paintings",
      region: "Bihar",
      artisans: 324,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
      description: "Traditional Mithila art with intricate patterns",
      featured: true
    },
    {
      id: 2,
      name: "Banarasi Sarees",
      region: "Uttar Pradesh",
      artisans: 156,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
      description: "Luxurious silk sarees with golden zari work"
    },
    {
      id: 3,
      name: "Channapatna Toys",
      region: "Karnataka",
      artisans: 89,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
      description: "Eco-friendly wooden toys with natural colors"
    },
    {
      id: 4,
      name: "Kashmiri Carpets",
      region: "Jammu & Kashmir",
      artisans: 67,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      description: "Hand-knotted carpets with Persian influences"
    },
    {
      id: 5,
      name: "Blue Pottery",
      region: "Rajasthan",
      artisans: 142,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68dc2?w=400",
      description: "Vibrant blue ceramic art from Jaipur"
    },
    {
      id: 6,
      name: "Kantha Embroidery",
      region: "West Bengal",
      artisans: 203,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
      description: "Traditional running stitch embroidery"
    }
  ];

  return (
    <div>
      <Header />
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">
              {t('Craft Categories')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t("Discover India's Rich")}
              <span className="gradient-text"> {t('Artistic Heritage')}</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("From intricate Madhubani paintings to luxurious Banarasi sarees, explore authentic crafts that have been passed down through generations.")}
            </p>
          </div>

          {/* Categories List */}
          <div className="max-w-4xl mx-auto space-y-12">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/categories/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="block group"
              >
                <div className="bg-card rounded-lg p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    {/* Left side - Main content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <h2 className="text-2xl font-bold font-noto text-foreground group-hover:text-primary transition-colors">
                          {category.name}
                        </h2>
                        {/* Rating */}
                        <div className="flex items-center bg-primary/10 px-3 py-1 rounded-full">
                          <Star className="h-4 w-4 text-gold fill-current mr-1" />
                          <span className="text-sm font-medium text-gold">{category.rating}</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold text-muted-foreground mb-3">
                        {category.name}
                      </h3>

                      <p className="text-muted-foreground mb-4 text-base leading-relaxed">
                        {category.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-2 text-primary" />
                          {category.region}
                        </div>
                        <div className="text-sm text-muted-foreground font-medium">
                          {category.artisans} {t('artisans')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Categories;

