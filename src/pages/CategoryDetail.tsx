import { useParams, Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Star, ArrowLeft, ShoppingBag } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const categories = [
  {
    id: 1,
    name: "Madhubani Paintings",
    region: "Bihar",
    artisans: 324,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    description: "Traditional Mithila art with intricate patterns",
    featured: true,
    longDescription: "Madhubani painting, also known as Mithila painting, is a style of Indian painting, practiced in the Mithila region of the Indian subcontinent. This painting is done with a variety of tools, including fingers, twigs, brushes, nib-pens, and matchsticks, using natural dyes and pigments. It is characterized by its eye-catching geometrical patterns. There is ritual content for particular occasions, such as birth or marriage, and festivals, such as Holi, Surya Shasti, Kali Puja, Upanayana, and Durga Puja."
  },
  {
    id: 2,
    name: "Banarasi Sarees",
    region: "Uttar Pradesh",
    artisans: 156,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
    description: "Luxurious silk sarees with golden zari work",
    longDescription: "Banarasi sarees are among the finest sarees in India and are known for their gold and silver brocade or zari work. These sarees are made of finely woven silk and are decorated with intricate designs, often depicting scenes from Hindu mythology. The weaving process is highly skilled and involves multiple artisans working together to create these masterpieces."
  },
  {
    id: 3,
    name: "Channapatna Toys",
    region: "Karnataka",
    artisans: 89,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    description: "Eco-friendly wooden toys with natural colors",
    longDescription: "Channapatna toys are a particular form of wooden toys (kathputli) that are manufactured in the town of Channapatna in the Ramanagara district of Karnataka state, India. This traditional craft is protected as a geographical indication (GI) under the World Trade Organization, administered by the Channapatna Toys Manufacturers Association. The toys are made from soft wood, colored with vegetable dyes, and polished with natural oils."
  },
  {
    id: 4,
    name: "Kashmiri Carpets",
    region: "Jammu & Kashmir",
    artisans: 67,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
    description: "Hand-knotted carpets with Persian influences",
    longDescription: "Kashmiri carpets are known for their intricate designs and high quality. They are hand-knotted using fine wool and silk threads, often featuring floral patterns, paisley motifs, and geometric designs. The craftsmanship involves skilled artisans who spend months creating each piece, making them highly valued worldwide."
  },
  {
    id: 5,
    name: "Blue Pottery",
    region: "Rajasthan",
    artisans: 142,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68dc2?w=400",
    description: "Vibrant blue ceramic art from Jaipur",
    longDescription: "Blue pottery is widely recognized as a traditional craft of Jaipur, though it is believed to have been introduced by Mongol artisans. It is characterized by its vibrant blue glaze and intricate designs. The pottery is made from quartz and not clay, which gives it a unique texture and durability."
  },
  {
    id: 6,
    name: "Kantha Embroidery",
    region: "West Bengal",
    artisans: 203,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
    description: "Traditional running stitch embroidery",
    longDescription: "Kantha is a type of embroidery craft from West Bengal, India, and Bangladesh. The embroidery is done with a simple running stitch using a single thread. Traditionally, kantha work was done on old sarees and dhotis, layering them to make a quilt. The craft has evolved to include various items like sarees, salwar kameez, and home decor."
  }
];

const CategoryDetail = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const category = categories.find(cat =>
    cat.name.toLowerCase().replace(/\s+/g, '-') === categoryName
  );

  if (!category) {
    return (
      <div>
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Category Not Found</h1>
          <p className="text-muted-foreground">The category you're looking for doesn't exist.</p>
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
            <Link to="/categories">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Categories
            </Link>
          </Button>

          {/* Category Header */}
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            <div>
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div>
              <Badge className="mb-4 bg-secondary text-secondary-foreground">
                {category.region}
              </Badge>
              <h1 className="text-4xl font-bold font-noto mb-4">
                {category.name}
              </h1>
              <div className="flex items-center mb-4">
                <Star className="h-5 w-5 text-gold fill-current mr-1" />
                <span className="text-lg font-medium mr-4">{category.rating}</span>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1" />
                  {category.region}
                </div>
              </div>
              <p className="text-lg text-muted-foreground mb-6">
                {category.artisans} skilled artisans
              </p>
              <p className="text-muted-foreground mb-8">
                {category.longDescription}
              </p>
              <Button className="btn-heritage" asChild>
                <Link to={`/products/${category.name.toLowerCase().replace(/\s+/g, '-')}`}>
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Explore Products
                </Link>
              </Button>
            </div>
          </div>

          {/* Similar Categories */}
          <div>
            <h2 className="text-2xl font-bold mb-8">Similar Categories</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories
                .filter(cat => cat.id !== category.id)
                .slice(0, 3)
                .map((similarCategory) => (
                  <Link
                    key={similarCategory.id}
                    to={`/categories/${similarCategory.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="product-card group cursor-pointer"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={similarCategory.image}
                        alt={similarCategory.name}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                      <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center">
                        <Star className="h-3 w-3 text-gold fill-current mr-1" />
                        <span className="text-sm font-medium">{similarCategory.rating}</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold font-noto group-hover:text-primary transition-colors mb-2">
                        {similarCategory.name}
                      </h3>
                      <p className="text-muted-foreground mb-4 line-clamp-2">
                        {similarCategory.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-1 text-primary" />
                          {similarCategory.region}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {similarCategory.artisans} artisans
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default CategoryDetail;
