import { useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Star, Award, Users } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ArtisanRegistrationDialog from '@/components/ArtisanRegistrationDialog';
import { useTranslation } from 'react-i18next';

// Sample artisans data
const artisans = [
  {
    id: 1,
    name: "Rajesh Kumar",
    specialization: "Madhubani Painting",
    experience: "15 years",
    region: "Bihar",
    rating: 4.9,
    projectsCompleted: 450,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    description: "Master of traditional Madhubani art, specializing in wedding ceremonies and festivals.",
    awards: ["State Art Excellence Award 2022", "National Craftsman Recognition"]
  },
  {
    id: 2,
    name: "Priya Sharma",
    specialization: "Banarasi Saree Weaving",
    experience: "12 years",
    region: "Uttar Pradesh",
    rating: 4.8,
    projectsCompleted: 320,
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400",
    description: "Expert weaver of luxurious Banarasi silk sarees with intricate gold zari work.",
    awards: ["Master Weaver Certificate", "Export Quality Recognition"]
  },
  {
    id: 3,
    name: "Arun Patel",
    specialization: "Channapatna Toys",
    experience: "18 years",
    region: "Karnataka",
    rating: 4.7,
    projectsCompleted: 680,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    description: "Traditional wooden toy craftsman using eco-friendly vegetable dyes and natural oils.",
    awards: ["GI Tag Artisan", "Heritage Craftsman Award"]
  },
  {
    id: 4,
    name: "Meera Singh",
    specialization: "Kashmiri Carpets",
    experience: "20 years",
    region: "Jammu & Kashmir",
    rating: 4.9,
    projectsCompleted: 290,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    description: "Master knotter of Persian-inspired Kashmiri carpets using premium wool and silk.",
    awards: ["International Crafts Award", "Master Artisan Status"]
  },
  {
    id: 5,
    name: "Vijay Rao",
    specialization: "Blue Pottery",
    experience: "14 years",
    region: "Rajasthan",
    rating: 4.6,
    projectsCompleted: 520,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    description: "Specialist in traditional blue pottery from Jaipur, creating unique ceramic art pieces.",
    awards: ["Rajasthan State Award", "Traditional Arts Excellence"]
  },
  {
    id: 6,
    name: "Anjali Gupta",
    specialization: "Kantha Embroidery",
    experience: "16 years",
    region: "West Bengal",
    rating: 4.8,
    projectsCompleted: 380,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    description: "Expert in traditional kantha stitch embroidery, creating beautiful quilts and textiles.",
    awards: ["Bengal Craft Heritage Award", "Women Artisan Excellence"]
  },
  {
    id: 7,
    name: "Suresh Reddy",
    specialization: "Bidriware",
    experience: "22 years",
    region: "Karnataka",
    rating: 4.9,
    projectsCompleted: 410,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    description: "Master craftsman of Bidriware, creating silver-inlaid metal art with intricate designs.",
    awards: ["UNESCO Craft Recognition", "Lifetime Achievement Award"]
  },
  {
    id: 8,
    name: "Kavita Jain",
    specialization: "Phulkari Embroidery",
    experience: "13 years",
    region: "Punjab",
    rating: 4.7,
    projectsCompleted: 295,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    description: "Specialist in traditional Phulkari embroidery from Punjab, creating festive garments.",
    awards: ["Punjab Craft Excellence", "Cultural Heritage Recognition"]
  },
  {
    id: 9,
    name: "Ravi Shankar",
    specialization: "Dhokra Metal Casting",
    experience: "19 years",
    region: "West Bengal",
    rating: 4.8,
    projectsCompleted: 340,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    description: "Expert in traditional lost-wax metal casting, creating tribal art and figurines.",
    awards: ["Tribal Arts Award", "GI Protected Craft"]
  }
];

const Artisans = () => {
  const { t } = useTranslation();

  // Auto scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <Header />
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">
              {t('Master Artisans')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('Meet Our Skilled Artisans')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('Discover the talented craftsmen and women behind India\'s rich artistic heritage. Each artisan brings decades of experience and traditional knowledge to their craft.')}
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">{artisans.length}</div>
              <div className="text-sm text-muted-foreground">{t('Expert Artisans')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {artisans.reduce((total, artisan) => total + artisan.projectsCompleted, 0).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">{t('Projects Completed')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {Math.round(artisans.reduce((total, artisan) => total + parseInt(artisan.experience.replace(' years', '')), 0) / artisans.length)}
              </div>
              <div className="text-sm text-muted-foreground">{t('Avg Experience')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {artisans.filter(artisan => artisan.awards.length > 0).length}
              </div>
              <div className="text-sm text-muted-foreground">{t('Award Winners')}</div>
            </div>
          </div>

          {/* Artisans Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artisans.map((artisan) => (
              <Card key={artisan.id} className="product-card group overflow-hidden hover:shadow-xl transition-all duration-300">
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={artisan.image}
                      alt={artisan.name}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                    {/* Rating */}
                    <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center">
                      <Star className="h-3 w-3 text-gold fill-current mr-1" />
                      <span className="text-sm font-medium">{artisan.rating}</span>
                    </div>

                    {/* Experience Badge */}
                    <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm px-2 py-1 rounded-full">
                      <span className="text-xs font-medium text-primary-foreground">{artisan.experience}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <CardTitle className="text-xl font-noto mb-1 group-hover:text-primary transition-colors">
                        {artisan.name}
                      </CardTitle>
                      <p className="text-primary font-medium text-sm">{artisan.specialization}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {artisan.description}
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1 text-primary" />
                      {artisan.region}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-1" />
                      {artisan.projectsCompleted} projects
                    </div>
                  </div>

                  {/* Awards */}
                  {artisan.awards.length > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center text-sm font-medium text-primary mb-2">
                        <Award className="h-4 w-4 mr-1" />
                        {t('Awards & Recognition')}
                      </div>
                      <div className="space-y-1">
                        {artisan.awards.slice(0, 2).map((award, index) => (
                          <div key={index} className="text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded">
                            {award}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* <Button className="w-full btn-heritage">
                    {t('View Profile')}
                  </Button> */}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <div className="bg-secondary/50 rounded-lg p-8">
              <h2 className="text-2xl font-bold font-noto mb-4">
                {t('Want to Become an Artisan?')}
              </h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                {t('Join our community of skilled craftsmen and women. Share your traditional knowledge and connect with customers worldwide.')}
              </p>
              <ArtisanRegistrationDialog>
                <Button className="btn-heritage">
                  {t('Register as Artisan')}
                </Button>
              </ArtisanRegistrationDialog>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Artisans;