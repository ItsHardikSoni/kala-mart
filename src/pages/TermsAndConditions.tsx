import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { FileText, Users, ShoppingCart, Truck, Shield, AlertTriangle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

const TermsAndConditions = () => {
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
              {t('Legal')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('Terms and Conditions')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('Please read these terms carefully before using our platform.')}
            </p>
          </div>

          {/* Last Updated */}
          <div className="text-center mb-8">
            <p className="text-sm text-muted-foreground">
              {t('Last updated: December 2024')}
            </p>
          </div>

          {/* Overview Cards */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <CardTitle className="text-sm">{t('User Agreement')}</CardTitle>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mb-2">
                  <ShoppingCart className="h-5 w-5 text-green-600" />
                </div>
                <CardTitle className="text-sm">{t('Purchasing')}</CardTitle>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mb-2">
                  <Truck className="h-5 w-5 text-orange-600" />
                </div>
                <CardTitle className="text-sm">{t('Shipping')}</CardTitle>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                  <Shield className="h-5 w-5 text-purple-600" />
                </div>
                <CardTitle className="text-sm">{t('Protection')}</CardTitle>
              </CardHeader>
            </Card>
          </div>

          {/* Terms Content */}
          <div className="space-y-8">

            {/* 1. Acceptance of Terms */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                  {t('Acceptance of Terms')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {t('By accessing and using KalaMitra platform, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this platform.')}
                </p>
              </CardContent>
            </Card>

            {/* 2. Use License */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                  {t('Use License')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('Permission is granted to temporarily access the materials (information or software) on KalaMitra\'s platform for personal, non-commercial transitory viewing only.')}
                  </p>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-medium text-red-900 mb-2 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      {t('Prohibited Uses')}
                    </h4>
                    <ul className="text-red-800 text-sm space-y-1">
                      <li>• {t('Modifying or copying materials')}</li>
                      <li>• {t('Using materials for commercial purposes')}</li>
                      <li>• {t('Attempting to decompile or reverse engineer')}</li>
                      <li>• {t('Removing copyright or proprietary notations')}</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 3. User Accounts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                  {t('User Accounts')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for safeguarding the password and for all activities that occur under your account.')}
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-medium text-blue-900 mb-2">{t('Your Responsibilities')}</h4>
                      <ul className="text-blue-800 text-sm space-y-1">
                        <li>• {t('Keep account information updated')}</li>
                        <li>• {t('Maintain password security')}</li>
                        <li>• {t('Report unauthorized access')}</li>
                        <li>• {t('Use platform legally')}</li>
                      </ul>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-medium text-green-900 mb-2">{t('Our Rights')}</h4>
                      <ul className="text-green-800 text-sm space-y-1">
                        <li>• {t('Terminate accounts for violations')}</li>
                        <li>• {t('Modify service offerings')}</li>
                        <li>• {t('Update terms with notice')}</li>
                        <li>• {t('Protect platform integrity')}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 4. Products and Pricing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</span>
                  {t('Products and Pricing')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('All products are handcrafted by skilled artisans. While we strive for accuracy, slight variations in color, size, or design may occur due to the handmade nature of our products.')}
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">{t('Pricing')}</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• {t('Prices displayed are in INR')}</li>
                        <li>• {t('Prices include applicable taxes')}</li>
                        <li>• {t('Shipping costs calculated separately')}</li>
                        <li>• {t('Prices subject to change without notice')}</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">{t('Product Quality')}</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• {t('Authentic handcrafted products')}</li>
                        <li>• {t('Natural material variations')}</li>
                        <li>• {t('Quality control standards')}</li>
                        <li>• {t('Customer satisfaction guarantee')}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 5. Orders and Payment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">5</span>
                  {t('Orders and Payment')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('All orders are subject to acceptance and availability. Payment must be received in full before order processing begins.')}
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">{t('Payment Methods')}</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• {t('Credit/Debit Cards')}</li>
                        <li>• {t('Net Banking')}</li>
                        <li>• {t('UPI')}</li>
                        <li>• {t('Cash on Delivery')}</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">{t('Order Processing')}</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• {t('Order confirmation via email')}</li>
                        <li>• {t('Processing within 2-3 business days')}</li>
                        <li>• {t('Shipping tracking information')}</li>
                        <li>• {t('Delivery within 7-14 days')}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 6. Shipping and Delivery */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">6</span>
                  {t('Shipping and Delivery')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('We strive to deliver your orders within the estimated timeframe. However, delays may occur due to unforeseen circumstances.')}
                  </p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                      <h4 className="font-medium text-blue-900 mb-2">{t('Standard Delivery')}</h4>
                      <p className="text-blue-800 text-sm">7-14 days</p>
                      <p className="text-blue-700 text-xs">Free shipping on orders above ₹999</p>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                      <h4 className="font-medium text-green-900 mb-2">{t('Express Delivery')}</h4>
                      <p className="text-green-800 text-sm">3-5 days</p>
                      <p className="text-green-700 text-xs">Additional charges apply</p>
                    </div>
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                      <h4 className="font-medium text-purple-900 mb-2">{t('International')}</h4>
                      <p className="text-purple-800 text-sm">14-21 days</p>
                      <p className="text-purple-700 text-xs">Customs duties may apply</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 7. Limitation of Liability */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">7</span>
                  {t('Limitation of Liability')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('In no event shall KalaMitra or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our platform.')}
                  </p>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <h4 className="font-medium text-amber-900 mb-2">{t('Important Notice')}</h4>
                    <p className="text-amber-800 text-sm">
                      {t('While we take every precaution to ensure product quality and timely delivery, we cannot be held responsible for circumstances beyond our reasonable control.')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 8. Governing Law */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">8</span>
                  {t('Governing Law')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t('These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in New Delhi, India.')}
                </p>
              </CardContent>
            </Card>

            {/* 9. Changes to Terms */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">9</span>
                  {t('Changes to Terms')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t('We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on our platform. Your continued use of our services constitutes acceptance of the modified terms.')}
                </p>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-center">{t('Questions About These Terms?')}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">
                  {t('If you have any questions about these Terms and Conditions, please contact us.')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-medium">{t('Legal Support')}</p>
                    <p className="text-muted-foreground">legal@kalamitra.in</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-medium">{t('General Support')}</p>
                    <p className="text-muted-foreground">support@kalamitra.in</p>
                  </div>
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

export default TermsAndConditions;