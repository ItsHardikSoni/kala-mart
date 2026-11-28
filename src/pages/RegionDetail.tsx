import { useParams, Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Users, Palette, ArrowLeft, Star } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const regions = [
  {
    id: 1,
    name: "Rajasthan",
    specialties: ["Blue Pottery", "Block Printing", "Miniature Paintings", "Bandhej"],
    artisans: 1200,
    crafts: 450,
    image: "https://images.unsplash.com/photo-1477650112969-d31d2b42d4c9?w=600",
    color: "from-orange-500 to-red-500",
    description: "Land of vibrant colors and royal craftsmanship",
    longDescription: "Rajasthan, the land of kings, is renowned for its rich cultural heritage and vibrant crafts. From the intricate blue pottery of Jaipur to the colorful block printing of Bagru, Rajasthan offers a treasure trove of traditional arts. The state's crafts reflect its royal past and desert landscape, with techniques passed down through generations of skilled artisans.",
    categories: [
      {
        id: 5,
        name: "Blue Pottery",
        region: "Rajasthan",
        artisans: 142,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68dc2?w=400",
        description: "Vibrant blue ceramic art from Jaipur"
      }
    ]
  },
  {
    id: 2,
    name: "West Bengal",
    specialties: ["Kantha Embroidery", "Dokra Art", "Terracotta", "Baluchari Sarees"],
    artisans: 980,
    crafts: 380,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
    color: "from-green-500 to-teal-500",
    description: "Cultural heart of Bengal's artistic heritage",
    longDescription: "West Bengal is a cultural powerhouse known for its diverse artistic traditions. From the intricate kantha embroidery of rural Bengal to the bronze dokra art of Bishnupur, the state showcases a blend of folk and classical arts. The region's crafts are deeply intertwined with its literary and cultural heritage.",
    categories: [
      {
        id: 6,
        name: "Kantha Embroidery",
        region: "West Bengal",
        artisans: 203,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
        description: "Traditional running stitch embroidery"
      }
    ]
  },
  {
    id: 3,
    name: "Kashmir",
    specialties: ["Carpet Weaving", "Pashmina Shawls", "Paper Mache", "Walnut Wood Carving"],
    artisans: 450,
    crafts: 200,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
    color: "from-blue-500 to-purple-500",
    description: "Paradise of intricate handwoven crafts",
    longDescription: "Kashmir, known as paradise on earth, produces some of the finest crafts in India. The region's carpet weaving tradition dates back centuries, while pashmina shawls are renowned worldwide for their softness and warmth. Kashmir's crafts reflect the region's rich Islamic and Buddhist heritage.",
    categories: [
      {
        id: 4,
        name: "Kashmiri Carpets",
        region: "Jammu & Kashmir",
        artisans: 67,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        description: "Hand-knotted carpets with Persian influences"
      }
    ]
  },
  {
    id: 4,
    name: "Tamil Nadu",
    specialties: ["Tanjore Paintings", "Bronze Sculptures", "Silk Weaving", "Chettinad Tiles"],
    artisans: 1100,
    crafts: 420,
    image: "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?w=600",
    color: "from-yellow-500 to-orange-500",
    description: "Temple art and classical craft traditions",
    longDescription: "Tamil Nadu's crafts are deeply rooted in its ancient temple traditions and Dravidian culture. The state's bronze casting techniques date back over 2000 years, while Tanjore paintings combine classical art forms with temple iconography. Tamil Nadu represents the classical southern Indian craft tradition."
  },
  {
    id: 5,
    name: "Gujarat",
    specialties: ["Patola Silk", "Ajrakh Printing", "Embroidery", "Tie & Dye"],
    artisans: 890,
    crafts: 350,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68dc2?w=600",
    color: "from-pink-500 to-purple-500",
    description: "Hub of textile arts and mirror work",
    longDescription: "Gujarat is India's textile powerhouse, known for its intricate weaving and printing techniques. The state's patola silk sarees are considered among the most complex textiles in the world, while ajrakh printing showcases ancient resist-dyeing techniques. Gujarat's crafts reflect its maritime trading history and cultural diversity."
  },
  {
    id: 6,
    name: "Karnataka",
    specialties: ["Channapatna Toys", "Mysore Silk", "Sandalwood Carving", "Bidriware"],
    artisans: 720,
    crafts: 290,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600",
    color: "from-emerald-500 to-green-500",
    description: "Eco-friendly crafts and royal traditions",
    longDescription: "Karnataka combines royal Mysore traditions with eco-friendly crafts. The state's sandalwood carving and Channapatna toy-making traditions are protected as geographical indications. Karnataka's crafts blend royal patronage with sustainable, nature-friendly techniques.",
    categories: [
      {
        id: 3,
        name: "Channapatna Toys",
        region: "Karnataka",
        artisans: 89,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
        description: "Eco-friendly wooden toys with natural colors"
      }
    ]
  },
  {
    id: 7,
    name: "Uttar Pradesh",
    specialties: ["Banarasi Sarees", "Zardozi Embroidery", "Brassware", "Marble Inlay"],
    artisans: 1500,
    crafts: 520,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
    color: "from-red-500 to-pink-500",
    description: "Heartland of Indian crafts and textiles",
    longDescription: "Uttar Pradesh, India's most populous state, is also its craft capital. Varanasi's silk weaving and Agra's marble inlay work are world-famous. The state's crafts reflect the rich cultural heritage of the Indo-Gangetic plain, from Mughal influences to local folk traditions.",
    categories: [
      {
        id: 2,
        name: "Banarasi Sarees",
        region: "Uttar Pradesh",
        artisans: 156,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
        description: "Luxurious silk sarees with golden zari work"
      }
    ]
  },
  {
    id: 8,
    name: "Bihar",
    specialties: ["Madhubani Paintings", "Sikki Grass Products", "Wood Carving", "Lacquerware"],
    artisans: 650,
    crafts: 240,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
    color: "from-purple-500 to-indigo-500",
    description: "Ancient land of folk arts and paintings",
    longDescription: "Bihar, the land of ancient universities and Buddhist heritage, is home to some of India's most ancient craft traditions. Madhubani painting, with its ritual significance, and sikki grass crafts showcase the state's rich folk art heritage. Bihar's crafts are deeply connected to its cultural and religious traditions.",
    categories: [
      {
        id: 1,
        name: "Madhubani Paintings",
        region: "Bihar",
        artisans: 324,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
        description: "Traditional Mithila art with intricate patterns"
      }
    ]
  }
];

const RegionDetail = () => {
  const { regionName } = useParams<{ regionName: string }>();
  const region = regions.find(reg =>
    reg.name.toLowerCase().replace(/\s+/g, '-') === regionName
  );

  if (!region) {
    return (
      <div>
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Region Not Found</h1>
          <p className="text-muted-foreground">The region you're looking for doesn't exist.</p>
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
            <Link to="/regions">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Regions
            </Link>
          </Button>

          {/* Region Header */}
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            <div>
              <img
                src={region.image}
                alt={region.name}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div>
              <Badge className="mb-4 bg-secondary text-secondary-foreground">
                <MapPin className="h-4 w-4 mr-1" />
                {region.name}
              </Badge>
              <h1 className="text-4xl font-bold font-noto mb-4">
                Crafts of {region.name}
              </h1>
              <div className="flex items-center mb-4">
                <Users className="h-5 w-5 text-primary mr-2" />
                <span className="text-lg font-medium mr-4">{region.artisans} artisans</span>
                <Palette className="h-5 w-5 text-primary mr-2" />
                <span className="text-lg font-medium">{region.crafts} products</span>
              </div>
              <p className="text-muted-foreground mb-8">
                {region.longDescription}
              </p>
              <Button className="btn-heritage">
                <Palette className="mr-2 h-5 w-5" />
                Explore All Crafts
              </Button>
            </div>
          </div>

          {/* Craft Specialties */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-8">Craft Specialties</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {region.specialties.map((specialty, index) => (
                <Card key={index} className="text-center p-6">
                  <CardContent className="p-0">
                    <Palette className="h-8 w-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold">{specialty}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Featured Categories */}
          {region.categories && region.categories.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-8">Featured Categories</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {region.categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/categories/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="product-card group cursor-pointer"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                      <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center">
                        <Star className="h-3 w-3 text-gold fill-current mr-1" />
                        <span className="text-sm font-medium">{category.rating}</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold font-noto group-hover:text-primary transition-colors mb-2">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground mb-4 line-clamp-2">
                        {category.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-1 text-primary" />
                          {category.region}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {category.artisans} artisans
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Similar Regions */}
          <div>
            <h2 className="text-2xl font-bold mb-8">Explore Other Regions</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regions
                .filter(reg => reg.id !== region.id)
                .slice(0, 3)
                .map((similarRegion) => (
                  <Card key={similarRegion.id} className="artisan-card group cursor-pointer overflow-hidden">
                    <div className="relative">
                      <img
                        src={similarRegion.image}
                        alt={`${similarRegion.name} crafts`}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${similarRegion.color} opacity-60`}></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="text-2xl font-bold font-noto">{similarRegion.name}</h3>
                        <p className="text-sm opacity-90">{similarRegion.description}</p>
                      </div>

                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
                        <div className="text-center">
                          <div className="text-sm font-bold text-primary">{similarRegion.artisans}</div>
                          <div className="text-xs text-muted-foreground">Artisans</div>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center text-muted-foreground">
                            <Users className="h-4 w-4 mr-1 text-primary" />
                            {similarRegion.artisans} artisans
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <Palette className="h-4 w-4 mr-1 text-primary" />
                            {similarRegion.crafts} products
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          className="w-full btn-outline-heritage group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                          asChild
                        >
                          <Link to={`/regions/${similarRegion.name.toLowerCase().replace(/\s+/g, '-')}`}>
                            Explore {similarRegion.name}
                            <ArrowLeft className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform rotate-180" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default RegionDetail;
