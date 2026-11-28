import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, Users, ShoppingBag, Truck } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

const ContactUs = () => {
  const { t } = useTranslation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: '',
    message: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    alert(t('Thank you for your message. We will get back to you within 24 hours.'));
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      category: '',
      message: ''
    });
  };

  return (
    <div>
      <Header />
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">
              {t('Get in Touch')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('Contact Us')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('Have questions about our products, orders, or artisans? We\'re here to help you.')}
            </p>
          </div>

          {/* Contact Information Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Phone className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">{t('Call Us')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-2">{t('Speak directly with our support team')}</p>
                <p className="font-semibold text-lg">+91 1800-KALA-MITRA</p>
                <p className="text-sm text-muted-foreground">{t('Mon-Sat: 9 AM - 8 PM IST')}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Mail className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">{t('Email Us')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-2">{t('Get detailed responses to your queries')}</p>
                <p className="font-semibold text-lg">support@kalamitra.in</p>
                <p className="text-sm text-muted-foreground">{t('We respond within 24 hours')}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-xl">{t('Visit Us')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-2">{t('Meet our team in person')}</p>
                <p className="font-semibold text-lg">{t('New Delhi, India')}</p>
                <p className="text-sm text-muted-foreground">{t('By appointment only')}</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  {t('Send us a Message')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t('Full Name')} *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder={t('Enter your full name')}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('Email Address')} *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder={t('Enter your email')}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t('Phone Number')}</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder={t('Enter your phone number')}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">{t('Category')} *</Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder={t('Select a category')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">{t('General Inquiry')}</SelectItem>
                          <SelectItem value="orders">{t('Order Support')}</SelectItem>
                          <SelectItem value="products">{t('Product Information')}</SelectItem>
                          <SelectItem value="shipping">{t('Shipping & Delivery')}</SelectItem>
                          <SelectItem value="returns">{t('Returns & Refunds')}</SelectItem>
                          <SelectItem value="artisans">{t('Artisan Support')}</SelectItem>
                          <SelectItem value="technical">{t('Technical Support')}</SelectItem>
                          <SelectItem value="business">{t('Business Partnership')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">{t('Subject')} *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      placeholder={t('Brief description of your inquiry')}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">{t('Message')} *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder={t('Please provide details about your inquiry...')}
                      rows={5}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full btn-heritage">
                    <Send className="h-4 w-4 mr-2" />
                    {t('Send Message')}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Support Categories */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    {t('Customer Support')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <ShoppingBag className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">{t('Order Support')}</h4>
                      <p className="text-sm text-muted-foreground">{t('Track orders, modify deliveries, payment issues')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Users className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">{t('Artisan Support')}</h4>
                      <p className="text-sm text-muted-foreground">{t('Connect with artisans, product customization')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Truck className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">{t('Shipping Support')}</h4>
                      <p className="text-sm text-muted-foreground">{t('Delivery tracking, shipping costs, customs')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    {t('Response Times')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">{t('Phone Support')}</span>
                      <span className="text-sm font-medium text-green-600">{t('Immediate')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">{t('Email Support')}</span>
                      <span className="text-sm font-medium text-blue-600">{t('Within 24 hours')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">{t('Complex Issues')}</span>
                      <span className="text-sm font-medium text-orange-600">{t('2-3 business days')}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">{t('Quick Answers')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">{t('Common Questions')}</h4>
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-medium text-sm">{t('How do I track my order?')}</h5>
                      <p className="text-sm text-muted-foreground">{t('Check your account dashboard or contact support with your order number.')}</p>
                    </div>
                    <div>
                      <h5 className="font-medium text-sm">{t('Can I modify my order?')}</h5>
                      <p className="text-sm text-muted-foreground">{t('Orders can be modified within 2 hours of placement. Contact us immediately.')}</p>
                    </div>
                    <div>
                      <h5 className="font-medium text-sm">{t('Do you ship internationally?')}</h5>
                      <p className="text-sm text-muted-foreground">{t('Yes, we ship worldwide with customs clearance and tracking.')}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">{t('Popular Topics')}</h4>
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-medium text-sm">{t('Return Policy')}</h5>
                      <p className="text-sm text-muted-foreground">{t('7-day return window for unused items in original packaging.')}</p>
                    </div>
                    <div>
                      <h5 className="font-medium text-sm">{t('Payment Methods')}</h5>
                      <p className="text-sm text-muted-foreground">{t('Credit cards, UPI, net banking, and cash on delivery.')}</p>
                    </div>
                    <div>
                      <h5 className="font-medium text-sm">{t('Artisan Collaboration')}</h5>
                      <p className="text-sm text-muted-foreground">{t('We connect customers directly with skilled artisans.')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Business Hours */}
          <Card>
            <CardHeader>
              <CardTitle className="text-center">{t('Business Hours')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="font-semibold mb-2">{t('Customer Support')}</h4>
                  <p className="text-sm text-muted-foreground mb-1">{t('Monday - Saturday')}</p>
                  <p className="font-medium">9:00 AM - 8:00 PM IST</p>
                  <p className="text-sm text-muted-foreground mt-1">{t('Sunday: Closed')}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t('Emergency Support')}</h4>
                  <p className="text-sm text-muted-foreground mb-1">{t('24/7 for urgent issues')}</p>
                  <p className="font-medium">+91 1800-KALA-MITRA</p>
                  <p className="text-sm text-muted-foreground mt-1">{t('Order cancellations & urgent deliveries')}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t('Email Response')}</h4>
                  <p className="text-sm text-muted-foreground mb-1">{t('Average response time')}</p>
                  <p className="font-medium">4-6 hours</p>
                  <p className="text-sm text-muted-foreground mt-1">{t('During business hours')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ContactUs;