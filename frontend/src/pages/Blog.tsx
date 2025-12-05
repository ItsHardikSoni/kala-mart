import { useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

// Sample blog posts data
const blogPosts = [
  {
    id: 1,
    title: "The Art of Madhubani: Ancient Stories on Canvas",
    excerpt: "Discover the mesmerizing world of Madhubani paintings, where ancient traditions meet modern aesthetics. Learn about the techniques, symbolism, and cultural significance of this Bihar-based art form.",
    author: "Priya Sharma",
    date: "2024-01-15",
    readTime: "5 min read",
    category: "Art & Culture",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
    tags: ["Madhubani", "Traditional Art", "Bihar", "Cultural Heritage"]
  },
  {
    id: 2,
    title: "Banarasi Silk: Weaving Dreams Since Centuries",
    excerpt: "Explore the intricate world of Banarasi saree weaving. From the skilled artisans of Varanasi to the golden zari work that makes these sarees legendary worldwide.",
    author: "Rajesh Kumar",
    date: "2024-01-10",
    readTime: "7 min read",
    category: "Crafts & Textiles",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
    tags: ["Banarasi", "Silk", "Weaving", "Uttar Pradesh"]
  },
  {
    id: 3,
    title: "Blue Pottery of Jaipur: A Royal Legacy",
    excerpt: "Dive into the fascinating history of blue pottery from Jaipur. Learn how this art form evolved from Persian influences to become a hallmark of Rajasthani craftsmanship.",
    author: "Anjali Gupta",
    date: "2024-01-08",
    readTime: "6 min read",
    category: "Ceramics & Pottery",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68dc2?w=600",
    tags: ["Blue Pottery", "Jaipur", "Rajasthan", "Ceramics"]
  },
  {
    id: 4,
    title: "Channapatna Toys: Eco-Friendly Wooden Wonders",
    excerpt: "Explore Karnataka's famous Channapatna toys, known for their natural dyes and sustainable materials. A perfect blend of tradition and environmental consciousness.",
    author: "Vijay Rao",
    date: "2024-01-05",
    readTime: "4 min read",
    category: "Wood Crafts",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600",
    tags: ["Channapatna", "Wooden Toys", "Karnataka", "Eco-Friendly"]
  },
  {
    id: 5,
    title: "Kantha Embroidery: Stitching Stories with Threads",
    excerpt: "Discover the beautiful art of Kantha embroidery from West Bengal. From traditional quilts to modern fashion, explore how this craft has evolved while maintaining its cultural essence.",
    author: "Meera Singh",
    date: "2024-01-03",
    readTime: "5 min read",
    category: "Embroidery & Textiles",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
    tags: ["Kantha", "Embroidery", "West Bengal", "Textiles"]
  },
  {
    id: 6,
    title: "Supporting Artisans: The Future of Indian Crafts",
    excerpt: "Learn about the challenges faced by traditional artisans and the initiatives being taken to preserve and promote India's rich craft heritage for future generations.",
    author: "Arun Patel",
    date: "2024-01-01",
    readTime: "8 min read",
    category: "Artisan Stories",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    tags: ["Artisans", "Sustainability", "Cultural Preservation", "Future of Crafts"]
  }
];

const categories = [
  "All Posts",
  "Art & Culture",
  "Crafts & Textiles",
  "Ceramics & Pottery",
  "Wood Crafts",
  "Embroidery & Textiles",
  "Artisan Stories"
];

const Blog = () => {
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
              {t('Our Blog')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('Stories from the World of Crafts')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('Explore the rich tapestry of Indian craftsmanship through stories, techniques, and the passionate artisans who keep these traditions alive.')}
            </p>
          </div>

          {/* Categories Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Featured Post */}
          <div className="mb-16">
            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative">
                  <img
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-primary-foreground">
                      {t('Featured')}
                    </Badge>
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {blogPosts[0].author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(blogPosts[0].date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {blogPosts[0].readTime}
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold font-noto mb-4">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {blogPosts[0].tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button className="w-fit">
                    {t('Read More')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <Card key={post.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="text-xs">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                  </div>

                  <CardTitle className="text-lg font-noto mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {post.readTime}
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 p-0">
                      {t('Read More')}
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="mt-16 text-center">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold font-noto mb-4">
                  {t('Stay Updated with Craft Stories')}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {t('Subscribe to our newsletter and get the latest stories, artisan spotlights, and craft techniques delivered to your inbox.')}
                </p>
                <div className="flex gap-2 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button>
                    {t('Subscribe')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Blog;