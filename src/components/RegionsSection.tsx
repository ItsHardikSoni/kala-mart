import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Users, Palette, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveMap from './InteractiveMap';

import { useTranslation } from 'react-i18next';

const RegionsSection = () => {
  const { t } = useTranslation();

  const regions = [
    {
      id: 1,
      name: t("Rajasthan"),
      specialties: [t("Blue Pottery"), t("Block Printing"), t("Miniature Paintings"), t("Bandhej")],
      artisans: 1200,
      crafts: 450,
      image: "https://images.unsplash.com/photo-1477650112969-d31d2b42d4c9?w=600",
      color: "from-orange-500 to-red-500",
      description: t("Land of vibrant colors and royal craftsmanship")
    },
    {
      id: 2,
      name: t("West Bengal"),
      specialties: [t("Kantha Embroidery"), t("Dokra Art"), t("Terracotta"), t("Baluchari Sarees")],
      artisans: 980,
      crafts: 380,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
      color: "from-green-500 to-teal-500",
      description: t("Cultural heart of Bengal's artistic heritage")
    },
    {
      id: 3,
      name: t("Kashmir"),
      specialties: [t("Carpet Weaving"), t("Pashmina Shawls"), t("Paper Mache"), t("Walnut Wood Carving")],
      artisans: 450,
      crafts: 200,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
      color: "from-blue-500 to-purple-500",
      description: t("Paradise of intricate handwoven crafts")
    },
    {
      id: 4,
      name: t("Tamil Nadu"),
      specialties: [t("Tanjore Paintings"), t("Bronze Sculptures"), t("Silk Weaving"), t("Chettinad Tiles")],
      artisans: 1100,
      crafts: 420,
      image: "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?w=600",
      color: "from-yellow-500 to-orange-500",
      description: t("Temple art and classical craft traditions")
    },
    {
      id: 5,
      name: t("Gujarat"),
      specialties: [t("Patola Silk"), t("Ajrakh Printing"), t("Embroidery"), t("Tie & Dye")],
      artisans: 890,
      crafts: 350,
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68dc2?w=600",
      color: "from-pink-500 to-purple-500",
      description: t("Hub of textile arts and mirror work")
    },
    {
      id: 6,
      name: t("Karnataka"),
      specialties: [t("Channapatna Toys"), t("Mysore Silk"), t("Sandalwood Carving"), t("Bidriware")],
      artisans: 720,
      crafts: 290,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600",
      color: "from-emerald-500 to-green-500",
      description: t("Eco-friendly crafts and royal traditions")
    },
    {
      id: 7,
      name: t("Uttar Pradesh"),
      specialties: [t("Banarasi Sarees"), t("Zardozi Embroidery"), t("Brassware"), t("Marble Inlay")],
      artisans: 1500,
      crafts: 520,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
      color: "from-red-500 to-pink-500",
      description: t("Heartland of Indian crafts and textiles")
    },
    {
      id: 8,
      name: t("Bihar"),
      specialties: [t("Madhubani Paintings"), t("Sikki Grass Products"), t("Wood Carving"), t("Lacquerware")],
      artisans: 650,
      crafts: 240,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
      color: "from-purple-500 to-indigo-500",
      description: t("Ancient land of folk arts and paintings")
    }
  ];
  return (
    <section id="regions" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary text-primary-foreground">
            <MapPin className="h-4 w-4 mr-2" />
            {t('Regional Crafts')}
          </Badge>
          <h2 className="text-4xl font-bold font-noto mb-4">
            {t("Explore India's")}
            <span className="gradient-text"> {t('Diverse Craft Regions')}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("From the royal crafts of Rajasthan to the delicate textiles of Bengal, discover the unique artistic traditions of each Indian state.")}
          </p>
        </div>

        {/* Interactive Map */}
        <div className="mb-16">
          <InteractiveMap />
        </div>

        {/* Regions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regions.map((region, index) => (
            <Card
              key={region.id}
              className="artisan-card group cursor-pointer overflow-hidden"
            >
              <div className="relative">
                <img
                  src={region.image}
                  alt={`${region.name} ${t('crafts')}`}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${region.color} opacity-60`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                {/* Region Name Overlay */}
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold font-noto">{region.name}</h3>
                  <p className="text-sm opacity-90">{region.description}</p>
                </div>

                {/* Stats Overlay */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
                  <div className="text-center">
                    <div className="text-sm font-bold text-primary">{region.artisans}</div>
                    <div className="text-xs text-muted-foreground">{t('Artisans')}</div>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Specialties */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center">
                      <Palette className="h-4 w-4 mr-2 text-primary" />
                      {t('Craft Specialties')}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {region.specialties.slice(0, 3).map((specialty, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="text-xs"
                        >
                          {specialty}
                        </Badge>
                      ))}
                      {region.specialties.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{region.specialties.length - 3} {t('more')}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-muted-foreground">
                      <Users className="h-4 w-4 mr-1 text-primary" />
                      {region.artisans} {t('artisans')}
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Palette className="h-4 w-4 mr-1 text-primary" />
                      {region.crafts} {t('products')}
                    </div>
                  </div>

                  {/* Explore Button */}
                  <Button
                    variant="outline"
                    className="w-full btn-outline-heritage group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    asChild
                  >
                    <Link to={`/regions/${region.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      {t('Explore')} {region.name}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Card className="heritage-card inline-block">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold font-noto mb-4">
                {t("Can't Find Your Region?")}
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                {t("We're constantly expanding our network of artisans. Join our growing community and showcase your region's crafts.")}
              </p>
              <Button className="btn-heritage" asChild>
                <Link to="/submit-region">
                  {t('Submit Your Region')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default RegionsSection;
