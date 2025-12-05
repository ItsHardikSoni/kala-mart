import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { AlertTriangle, Clock, RefreshCw, CreditCard, Truck, Shield } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

const CancellationRefunds = () => {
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
              {t('Customer Support')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('Cancellation & Refunds')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('Our transparent cancellation and refund policies ensure fair treatment for all customers.')}
            </p>
          </div>

          {/* Overview Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{t('Easy Cancellation')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t('Cancel your order anytime before shipping with our simple online process.')}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <RefreshCw className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">{t('Quick Refunds')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t('Get your money back within 5-7 business days for eligible cancellations.')}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">{t('Fair Policies')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t('Transparent policies designed to protect both customers and artisans.')}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Cancellation Policy */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <AlertTriangle className="h-6 w-6 text-orange-500" />
                {t('Cancellation Policy')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">{t('Before Shipping')}</h3>
                <p className="text-muted-foreground mb-4">
                  {t('Orders can be cancelled at any time before they are shipped from our facility. You will receive a full refund including shipping costs.')}
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium">{t('Full Refund Available')}</p>
                  <p className="text-green-700 text-sm">{t('No questions asked cancellation before shipping')}</p>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold mb-3">{t('After Shipping')}</h3>
                <p className="text-muted-foreground mb-4">
                  {t('Once your order has been shipped, cancellation requests will be treated as return requests. Please refer to our return policy below.')}
                </p>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <p className="text-orange-800 font-medium">{t('Contact Customer Support')}</p>
                  <p className="text-orange-700 text-sm">{t('Our team will assist you with post-shipping cancellations')}</p>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold mb-3">{t('How to Cancel')}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-semibold text-primary">1</span>
                    </div>
                    <div>
                      <h4 className="font-medium">{t('Account Dashboard')}</h4>
                      <p className="text-sm text-muted-foreground">{t('Log into your account and navigate to order history')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-semibold text-primary">2</span>
                    </div>
                    <div>
                      <h4 className="font-medium">{t('Contact Support')}</h4>
                      <p className="text-sm text-muted-foreground">{t('Email us at support@kalamitra.in with your order number')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Refund Policy */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <CreditCard className="h-6 w-6 text-green-600" />
                {t('Refund Policy')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">{t('Refund Timeline')}</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-900 mb-2">{t('Online Payments')}</h4>
                    <p className="text-blue-800 text-sm mb-2">{t('5-7 business days')}</p>
                    <p className="text-blue-700 text-sm">{t('Refund processed to original payment method')}</p>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 className="font-medium text-purple-900 mb-2">{t('Cash on Delivery')}</h4>
                    <p className="text-purple-800 text-sm mb-2">{t('7-10 business days')}</p>
                    <p className="text-purple-700 text-sm">{t('Refund processed via bank transfer or original payment method')}</p>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold mb-3">{t('Refund Conditions')}</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">{t('Full refund for cancellations before shipping')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">{t('Partial refund for damaged or defective products')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">{t('No refund for change of mind after delivery')}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">{t('Shipping costs may apply for certain return scenarios')}</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Return Policy */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Truck className="h-6 w-6 text-blue-600" />
                {t('Return Policy')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">{t('Return Window')}</h3>
                <p className="text-muted-foreground mb-4">
                  {t('You can return products within 7 days of delivery for a full refund, provided the items are in their original condition.')}
                </p>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 font-medium">{t('Important Notice')}</p>
                  <p className="text-red-700 text-sm">{t('Handcrafted items may have natural variations and cannot be returned due to personal preference.')}</p>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-semibold mb-3">{t('Return Process')}</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-lg font-semibold text-primary">1</span>
                    </div>
                    <h4 className="font-medium mb-2">{t('Initiate Return')}</h4>
                    <p className="text-sm text-muted-foreground">{t('Contact our support team to start the return process')}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-lg font-semibold text-primary">2</span>
                    </div>
                    <h4 className="font-medium mb-2">{t('Package Item')}</h4>
                    <p className="text-sm text-muted-foreground">{t('Carefully package the item in original packaging')}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-lg font-semibold text-primary">3</span>
                    </div>
                    <h4 className="font-medium mb-2">{t('Ship Back')}</h4>
                    <p className="text-sm text-muted-foreground">{t('We provide return shipping labels for eligible returns')}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-center">{t('Need Help?')}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-6">
                {t('Our customer support team is here to help you with any questions about cancellations, refunds, or returns.')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="font-medium">{t('Email Support')}</p>
                  <p className="text-muted-foreground">support@kalamitra.in</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="font-medium">{t('Phone Support')}</p>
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

export default CancellationRefunds;