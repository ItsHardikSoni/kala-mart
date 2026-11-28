import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import { HelpCircle, ShoppingBag, Truck, Users, CreditCard, Shield, Globe } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

const FAQ = () => {
  const { t } = useTranslation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const faqCategories = [
    {
      icon: <ShoppingBag className="h-5 w-5" />,
      title: t('Orders & Shopping'),
      color: 'blue',
      questions: [
        {
          question: t('How do I place an order?'),
          answer: t('Browse our products, add items to your cart, and proceed to checkout. You\'ll need to create an account or log in to complete your purchase.')
        },
        {
          question: t('Can I modify my order after placing it?'),
          answer: t('Orders can be modified within 2 hours of placement by contacting our support team. After this window, modifications may not be possible.')
        },
        {
          question: t('Do you offer gift wrapping?'),
          answer: t('Yes, we offer complimentary eco-friendly gift wrapping for all orders. You can add this option during checkout.')
        },
        {
          question: t('Can I order custom-made products?'),
          answer: t('Many of our artisans offer customization services. Contact the artisan directly through their profile or reach out to our support team.')
        }
      ]
    },
    {
      icon: <CreditCard className="h-5 w-5" />,
      title: t('Payment & Pricing'),
      color: 'green',
      questions: [
        {
          question: t('What payment methods do you accept?'),
          answer: t('We accept credit/debit cards, UPI, net banking, and cash on delivery (COD) for eligible orders.')
        },
        {
          question: t('Is it safe to make online payments?'),
          answer: t('Yes, all payments are processed through secure, PCI-compliant gateways with 256-bit SSL encryption.')
        },
        {
          question: t('Do prices include taxes?'),
          answer: t('Yes, all displayed prices include applicable taxes (GST). There are no hidden charges at checkout.')
        },
        {
          question: t('Do you offer discounts or coupons?'),
          answer: t('We occasionally offer promotional discounts. Check our newsletter or social media for current offers and coupon codes.')
        }
      ]
    },
    {
      icon: <Truck className="h-5 w-5" />,
      title: t('Shipping & Delivery'),
      color: 'orange',
      questions: [
        {
          question: t('How long does shipping take?'),
          answer: t('Standard delivery takes 7-14 days, express delivery takes 3-5 days, and international shipping takes 14-21 days depending on the destination.')
        },
        {
          question: t('Do you ship internationally?'),
          answer: t('Yes, we ship worldwide. International orders may be subject to customs duties and taxes, which are the responsibility of the recipient.')
        },
        {
          question: t('How can I track my order?'),
          answer: t('Once your order ships, you\'ll receive a tracking number via email and SMS. You can also track orders through your account dashboard.')
        },
        {
          question: t('What are your shipping costs?'),
          answer: t('Shipping is free on orders above ₹999. For orders below this amount, costs start from ₹49 for standard delivery within India.')
        }
      ]
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: t('Returns & Refunds'),
      color: 'purple',
      questions: [
        {
          question: t('What is your return policy?'),
          answer: t('We offer a 7-day return window for unused items in their original condition and packaging. Some handcrafted items may have special return conditions.')
        },
        {
          question: t('How do I initiate a return?'),
          answer: t('Contact our support team to start the return process. We\'ll provide a return authorization and shipping label for eligible returns.')
        },
        {
          question: t('When will I receive my refund?'),
          answer: t('Refunds are processed within 5-7 business days after we receive your returned item. The timeline depends on your payment method.')
        },
        {
          question: t('Are there any items that cannot be returned?'),
          answer: t('Personalized or custom-made items, undergarments, and items damaged due to misuse cannot be returned. Handcrafted items may have natural variations.')
        }
      ]
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: t('Artisans & Products'),
      color: 'red',
      questions: [
        {
          question: t('How do you work with artisans?'),
          answer: t('We partner directly with skilled artisans across India, providing them fair compensation and a global marketplace for their handcrafted products.')
        },
        {
          question: t('Are your products authentic?'),
          answer: t('Yes, all products are handcrafted by verified artisans using traditional techniques and authentic materials. Each product tells a story of Indian craftsmanship.')
        },
        {
          question: t('Can I meet the artisans who made my product?'),
          answer: t('Many artisans are available for virtual meetings or collaborations. You can find contact information on individual artisan profiles.')
        },
        {
          question: t('Do you support sustainable practices?'),
          answer: t('Yes, we promote eco-friendly materials and sustainable production methods. Many of our artisans use traditional, environmentally conscious techniques.')
        }
      ]
    },
    {
      icon: <Globe className="h-5 w-5" />,
      title: t('Account & Support'),
      color: 'teal',
      questions: [
        {
          question: t('How do I create an account?'),
          answer: t('Click on "Sign Up" and provide your basic information. Account creation helps you track orders, save favorites, and communicate with artisans.')
        },
        {
          question: t('Can I change my account information?'),
          answer: t('Yes, you can update your profile information, shipping addresses, and preferences through your account dashboard.')
        },
        {
          question: t('How do I contact customer support?'),
          answer: t('You can reach us via phone (+91 1800-KALA-MITRA), email (support@kalamitra.in), or through our contact form. We respond within 24 hours.')
        },
        {
          question: t('Do you have a physical store?'),
          answer: t('Our main office is in New Delhi, India. We operate primarily as an online marketplace connecting artisans with global customers.')
        }
      ]
    }
  ];

  return (
    <div>
      <Header />
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">
              {t('Frequently Asked Questions')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('FAQ')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('Find answers to commonly asked questions about our platform, products, and services.')}
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <HelpCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input
                type="text"
                placeholder={t('Search FAQs...')}
                className="w-full pl-10 pr-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-8">
            {faqCategories.map((category, categoryIndex) => (
              <Card key={categoryIndex}>
                <CardHeader>
                  <CardTitle className={`flex items-center gap-3 text-xl`}>
                    <div className={`w-10 h-10 bg-${category.color}-100 rounded-full flex items-center justify-center`}>
                      <span className={`text-${category.color}-600`}>
                        {category.icon}
                      </span>
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} value={`item-${categoryIndex}-${faqIndex}`}>
                        <AccordionTrigger className="text-left">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Still Need Help */}
          <Card className="mt-12">
            <CardHeader>
              <CardTitle className="text-center">{t('Still Need Help?')}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-6">
                {t('Can\'t find the answer you\'re looking for? Our support team is here to help.')}
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">{t('Call Us')}</h4>
                  <p className="text-blue-800 font-semibold">+91 1800-KALA-MITRA</p>
                  <p className="text-blue-700 text-sm">{t('Mon-Sat: 9 AM - 8 PM IST')}</p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-medium text-green-900 mb-2">{t('Email Us')}</h4>
                  <p className="text-green-800 font-semibold">support@kalamitra.in</p>
                  <p className="text-green-700 text-sm">{t('Response within 24 hours')}</p>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h4 className="font-medium text-purple-900 mb-2">{t('Live Chat')}</h4>
                  <p className="text-purple-800 font-semibold">{t('Available 24/7')}</p>
                  <p className="text-purple-700 text-sm">{t('For urgent inquiries')}</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-medium transition-colors">
                  {t('Contact Support')}
                </button>
                <button className="border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 py-2 rounded-lg font-medium transition-colors">
                  {t('Browse Help Topics')}
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="text-center">{t('Quick Links')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4 text-center">
                <div>
                  <h4 className="font-medium mb-2">{t('Shopping Guide')}</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><a href="#" className="hover:text-primary transition-colors">{t('How to Order')}</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Size Guide')}</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Product Care')}</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">{t('Payment')}</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Payment Methods')}</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Security')}</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Failed Payments')}</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">{t('Delivery')}</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Tracking Orders')}</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Delivery Charges')}</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Address Change')}</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">{t('Returns')}</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Return Process')}</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Refund Timeline')}</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">{t('Exchange Policy')}</a></li>
                  </ul>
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

export default FAQ;