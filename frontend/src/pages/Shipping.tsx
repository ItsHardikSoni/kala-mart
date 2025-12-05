import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Truck, Clock, MapPin, Package, Shield, Globe } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

const Shipping = () => {
  const { t } = useTranslation();

  React.useEffect(() => {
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
              {t('Delivery Information')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('Shipping & Delivery')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('Learn about our shipping methods, delivery times, and policies.')}
            </p>
          </div>

          {/* Overview Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Truck className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">{t('Fast Delivery')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t('Careful handling and secure packaging for all handcrafted items.')}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">{t('Worldwide Shipping')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t('International delivery with customs support and tracking.')}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-xl">{t('Secure Packaging')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t('Eco-friendly materials and insurance coverage for valuable items.')}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Shipping Options */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Truck className="h-6 w-6 text-blue-600" />
                {t('Shipping Options')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="border border-green-200 bg-green-50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Package className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-green-900">{t('Standard Delivery')}</h3>
                      <p className="text-sm text-green-700">{t('7-14 business days')}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-green-800">
                    <li>• {t('Free shipping on orders above ₹999')}</li>
                    <li>• {t('Standard packaging')}</li>
                    <li>• {t('Email tracking updates')}</li>
                    <li>• {t('Available pan-India')}</li>
                  </ul>
                </div>

                <div className="border border-orange-200 bg-orange-50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <Clock className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-orange-900">{t('Express Delivery')}</h3>
                      <p className="text-sm text-orange-700">{t('3-5 business days')}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-orange-800">
                    <li>• {t('Additional ₹199 fee')}</li>
                    <li>• {t('Priority handling')}</li>
                    <li>• {t('SMS tracking updates')}</li>
                    <li>• {t('Available in major cities')}</li>
                  </ul>
                </div>

                <div className="border border-purple-200 bg-purple-50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Globe className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-purple-900">{t('International')}</h3>
                      <p className="text-sm text-purple-700">{t('14-21 business days')}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-purple-800">
                    <li>• {t('Customs clearance included')}</li>
                    <li>• {t('Import duties may apply')}</li>
                    <li>• {t('Full tracking support')}</li>
                    <li>• {t('Insurance coverage')}</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Costs */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">{t('Shipping Costs')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-2 text-left">{t('Order Value')}</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">{t('Standard Shipping')}</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">{t('Express Shipping')}</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">{t('International')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">{t('Below ₹500')}</td>
                      <td className="border border-gray-300 px-4 py-2">₹99</td>
                      <td className="border border-gray-300 px-4 py-2">₹199</td>
                      <td className="border border-gray-300 px-4 py-2">{t('Based on weight')}</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">₹500 - ₹999</td>
                      <td className="border border-gray-300 px-4 py-2">₹49</td>
                      <td className="border border-gray-300 px-4 py-2">₹149</td>
                      <td className="border border-gray-300 px-4 py-2">{t('Based on weight')}</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">{t('Above ₹999')}</td>
                      <td className="border border-gray-300 px-4 py-2 text-green-600 font-medium">{t('FREE')}</td>
                      <td className="border border-gray-300 px-4 py-2">₹99</td>
                      <td className="border border-gray-300 px-4 py-2">{t('Based on weight')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 text-sm">
                  <strong>{t('Note:')}</strong> {t('Shipping costs are calculated at checkout and may vary based on weight, dimensions, and destination. Free shipping applies to standard delivery only.')}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Information */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <MapPin className="h-6 w-6 text-red-600" />
                {t('Delivery Information')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">{t('Order Processing')}</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-semibold text-primary">1</span>
                    </div>
                    <div>
                      <h4 className="font-medium">{t('Order Confirmation')}</h4>
                      <p className="text-sm text-muted-foreground">{t('Email confirmation sent within 1 hour')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-semibold text-primary">2</span>
                    </div>
                    <div>
                      <h4 className="font-medium">{t('Quality Check')}</h4>
                      <p className="text-sm text-muted-foreground">{t('Each item inspected before shipping')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-semibold text-primary">3</span>
                    </div>
                    <div>
                      <h4 className="font-medium">{t('Secure Packaging')}</h4>
                      <p className="text-sm text-muted-foreground">{t('Eco-friendly materials used')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-semibold text-primary">4</span>
                    </div>
                    <div>
                      <h4 className="font-medium">{t('Tracking Update')}</h4>
                      <p className="text-sm text-muted-foreground">{t('SMS and email tracking updates')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold mb-3">{t('Delivery Areas')}</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2 text-green-700">{t('✅ Available')}</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• {t('All major Indian cities')}</li>
                      <li>• {t('Most tier-2 cities')}</li>
                      <li>• {t('International shipping')}</li>
                      <li>• {t('Remote areas (additional charges)')}</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2 text-orange-700">{t('⚠️ Limited Service')}</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• {t('Some remote villages')}</li>
                      <li>• {t('Certain international locations')}</li>
                      <li>• {t('During festival seasons')}</li>
                      <li>• {t('Extreme weather conditions')}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Packaging & Insurance */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Shield className="h-6 w-6 text-purple-600" />
                {t('Packaging & Insurance')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">{t('Packaging Standards')}</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{t('Bubble wrap and foam padding for fragile items')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{t('Eco-friendly corrugated boxes')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{t('Tamper-evident security seals')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{t('Handwritten care instructions')}</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-3">{t('Insurance Coverage')}</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{t('Full value insurance for orders above ₹2,000')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{t('Partial coverage for lower value orders')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{t('Claims process within 48 hours')}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{t('Damage assessment by certified experts')}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-center">{t('Shipping Questions?')}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-6">
                {t('Have questions about shipping costs, delivery times, or tracking? Our team is here to help.')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="font-medium">{t('Shipping Support')}</p>
                  <p className="text-muted-foreground">shipping@kalamitra.in</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="font-medium">{t('General Support')}</p>
                  <p className="text-muted-foreground">+91 1800-KALA-MITRA</p>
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

export default Shipping;