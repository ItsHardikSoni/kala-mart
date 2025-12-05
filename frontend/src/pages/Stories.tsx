import { useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, MessageCircle, Share2, MapPin, Award, Users } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

// Sample stories data
const stories = [
  {
    id: 1,
    title: "From Village to Global Stage: Priya's Madhubani Journey",
    artisan: "Priya Sharma",
    location: "Madhubani, Bihar",
    craft: "Madhubani Painting",
    story: "Priya grew up watching her grandmother create intricate Madhubani paintings on the walls of their home. What started as a childhood curiosity became her life's passion. Today, her artwork adorns walls in galleries across Europe and America, bringing Bihar's ancient art form to the world.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=600",
    likes: 1247,
    comments: 89,
    shares: 156,
    tags: ["Inspiration", "Women Artisan", "Global Recognition"],
    readTime: "3 min read"
  },
  {
    id: 2,
    title: "The Last Master Weaver of Varanasi",
    artisan: "Rajesh Kumar",
    location: "Varanasi, Uttar Pradesh",
    craft: "Banarasi Saree Weaving",
    story: "At 68 years old, Rajesh Kumar is one of the few remaining master weavers who still practices the traditional Banarasi weaving techniques passed down through generations. His hands, weathered by decades of delicate work, can create patterns that modern machines cannot replicate.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    likes: 2156,
    comments: 142,
    shares: 289,
    tags: ["Master Artisan", "Traditional Techniques", "Cultural Preservation"],
    readTime: "4 min read"
  },
  {
    id: 3,
    title: "Blue Dreams: A Potter's Journey in Jaipur",
    artisan: "Maya Singh",
    location: "Jaipur, Rajasthan",
    craft: "Blue Pottery",
    story: "Maya's family has been making blue pottery for five generations. When she took over the family business, she modernized their techniques while preserving the traditional recipes. Today, her studio produces everything from traditional vases to contemporary sculptures.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
    likes: 987,
    comments: 67,
    shares: 134,
    tags: ["Family Legacy", "Innovation", "Modern Craft"],
    readTime: "3 min read"
  },
  {
    id: 4,
    title: "Wooden Wonders: Crafting Joy for Children",
    artisan: "Arun Patel",
    location: "Channapatna, Karnataka",
    craft: "Wooden Toys",
    story: "Arun's toys aren't just playthings—they're heirlooms. Using sustainable wood and natural dyes, he creates toys that last generations. His workshop employs local youth, teaching them traditional techniques while ensuring the craft's future.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
    likes: 1876,
    comments: 98,
    shares: 245,
    tags: ["Sustainable Craft", "Youth Employment", "Educational Toys"],
    readTime: "3 min read"
  },
  {
    id: 5,
    title: "Threads of Tradition: Kantha's Quiet Revolution",
    artisan: "Anjali Gupta",
    location: "Kolkata, West Bengal",
    craft: "Kantha Embroidery",
    story: "Anjali started her kantha journey as a way to preserve family memories. Today, she leads a cooperative of 50 women artisans, creating everything from traditional quilts to high-fashion garments. Her work has been featured in Vogue and worn by celebrities.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
    likes: 3421,
    comments: 267,
    shares: 456,
    tags: ["Women Empowerment", "Fashion Industry", "Cooperative Success"],
    readTime: "5 min read"
  },
  {
    id: 6,
    title: "The Metal Magician of Bidriware",
    artisan: "Suresh Reddy",
    location: "Bidar, Karnataka",
    craft: "Bidriware",
    story: "Suresh learned Bidriware from his father at age 12. The craft requires 14 different stages and takes months to complete a single piece. Despite modern challenges, Suresh continues to produce museum-quality pieces that sell for thousands.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600",
    likes: 1654,
    comments: 123,
    shares: 198,
    tags: ["Complex Craft", "Museum Quality", "Heritage Craft"],
    readTime: "4 min read"
  }
];

const Stories = () => {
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
              {t('Artisan Stories')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('Voices from the Workshop')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('Every craft tells a story. Meet the passionate artisans who breathe life into India\'s rich artistic traditions, overcoming challenges and preserving heritage for future generations.')}
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">{stories.length}</div>
              <div className="text-sm text-muted-foreground">{t('Inspiring Stories')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {stories.reduce((total, story) => total + story.likes, 0).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">{t('Community Likes')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {stories.reduce((total, story) => total + story.comments, 0)}
              </div>
              <div className="text-sm text-muted-foreground">{t('Conversations')}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {new Set(stories.flatMap(story => story.tags)).size}
              </div>
              <div className="text-sm text-muted-foreground">{t('Unique Themes')}</div>
            </div>
          </div>

          {/* Stories Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {stories.map((story) => (
              <Card key={story.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.artisan}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-primary-foreground">
                        {story.craft}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="text-xs">
                        {story.readTime}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <CardTitle className="text-xl font-noto mb-3 group-hover:text-primary transition-colors">
                    {story.title}
                  </CardTitle>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center">
                      <Award className="h-4 w-4 mr-1" />
                      {story.artisan}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {story.location}
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-4">
                    {story.story}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {story.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <button className="flex items-center gap-1 hover:text-primary transition-colors">
                        <Heart className="h-4 w-4" />
                        {story.likes.toLocaleString()}
                      </button>
                      <button className="flex items-center gap-1 hover:text-primary transition-colors">
                        <MessageCircle className="h-4 w-4" />
                        {story.comments}
                      </button>
                      <button className="flex items-center gap-1 hover:text-primary transition-colors">
                        <Share2 className="h-4 w-4" />
                        {story.shares}
                      </button>
                    </div>
                    <Button size="sm">
                      {t('Read Full Story')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8">
                <Users className="mx-auto h-12 w-12 text-primary mb-4" />
                <h2 className="text-2xl font-bold font-noto mb-4">
                  {t('Share Your Artisan Story')}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {t('Every artisan has a unique story to tell. If you\'re a craftsman or know someone who is, we\'d love to feature your journey and inspire others in the community.')}
                </p>
                <div className="flex gap-4 justify-center">
                  <Button variant="outline">
                    {t('Submit Your Story')}
                  </Button>
                  <Button>
                    {t('Connect with Artisans')}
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

export default Stories;