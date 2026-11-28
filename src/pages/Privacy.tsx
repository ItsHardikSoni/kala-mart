import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Shield, Eye, Lock, Database, Users, Cookie } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

const Privacy = () => {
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
              {t('Privacy & Security')}
            </Badge>
            <h1 className="text-4xl font-bold font-noto mb-4">
              {t('Privacy Policy')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('Your privacy is important to us. Learn how we collect, use, and protect your information.')}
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
                  <Shield className="h-5 w-5 text-blue-600" />
                </div>
                <CardTitle className="text-sm">{t('Data Protection')}</CardTitle>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mb-2">
                  <Lock className="h-5 w-5 text-green-600" />
                </div>
                <CardTitle className="text-sm">{t('Secure Storage')}</CardTitle>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                  <Eye className="h-5 w-5 text-purple-600" />
                </div>
                <CardTitle className="text-sm">{t('Transparency')}</CardTitle>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mb-2">
                  <Users className="h-5 w-5 text-orange-600" />
                </div>
                <CardTitle className="text-sm">{t('User Rights')}</CardTitle>
              </CardHeader>
            </Card>
          </div>

          {/* Privacy Policy Content */}
          <div className="space-y-8">

            {/* 1. Information We Collect */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                  {t('Information We Collect')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('We collect information you provide directly to us, information we obtain automatically when you use our services, and information from third-party sources.')}
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">{t('Personal Information')}</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• {t('Name and contact details')}</li>
                        <li>• {t('Shipping and billing addresses')}</li>
                        <li>• {t('Payment information')}</li>
                        <li>• {t('Communication preferences')}</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">{t('Usage Information')}</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• {t('Device and browser information')}</li>
                        <li>• {t('IP address and location data')}</li>
                        <li>• {t('Pages visited and time spent')}</li>
                        <li>• {t('Purchase history')}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 2. How We Use Your Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                  {t('How We Use Your Information')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.')}
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-medium text-blue-900 mb-2">{t('Service Provision')}</h4>
                      <ul className="text-blue-800 text-sm space-y-1">
                        <li>• {t('Process orders and payments')}</li>
                        <li>• {t('Deliver products and services')}</li>
                        <li>• {t('Provide customer support')}</li>
                        <li>• {t('Send transaction confirmations')}</li>
                      </ul>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-medium text-green-900 mb-2">{t('Service Improvement')}</h4>
                      <ul className="text-green-800 text-sm space-y-1">
                        <li>• {t('Analyze usage patterns')}</li>
                        <li>• {t('Improve user experience')}</li>
                        <li>• {t('Develop new features')}</li>
                        <li>• {t('Personalize content')}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 3. Information Sharing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                  {t('Information Sharing')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.')}
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium">{t('Service Providers')}</h4>
                        <p className="text-sm text-muted-foreground">{t('We share information with trusted service providers who help us operate our platform (payment processors, shipping companies, etc.)')}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium">{t('Legal Requirements')}</h4>
                        <p className="text-sm text-muted-foreground">{t('We may disclose information when required by law or to protect our rights and safety')}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium">{t('Business Transfers')}</h4>
                        <p className="text-sm text-muted-foreground">{t('In the event of a merger or acquisition, customer information may be transferred to the new entity')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 4. Data Security */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</span>
                  {t('Data Security')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.')}
                  </p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                      <Database className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <h4 className="font-medium text-purple-900 mb-1">{t('Encryption')}</h4>
                      <p className="text-purple-800 text-sm">{t('Data encrypted in transit and at rest')}</p>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                      <Lock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <h4 className="font-medium text-blue-900 mb-1">{t('Access Control')}</h4>
                      <p className="text-blue-800 text-sm">{t('Strict access controls and authentication')}</p>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                      <Shield className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <h4 className="font-medium text-green-900 mb-1">{t('Monitoring')}</h4>
                      <p className="text-green-800 text-sm">{t('Continuous security monitoring')}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 5. Cookies and Tracking */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">5</span>
                  <Cookie className="h-5 w-5" />
                  {t('Cookies and Tracking')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and personalize content.')}
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">{t('Essential Cookies')}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{t('Required for basic site functionality')}</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• {t('User authentication')}</li>
                        <li>• {t('Shopping cart functionality')}</li>
                        <li>• {t('Security features')}</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">{t('Analytics Cookies')}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{t('Help us improve our services')}</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• {t('Website usage analysis')}</li>
                        <li>• {t('Performance monitoring')}</li>
                        <li>• {t('User experience optimization')}</li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-amber-800 text-sm">
                      <strong>{t('Cookie Control:')}</strong> {t('You can control cookie settings through your browser preferences. However, disabling certain cookies may affect site functionality.')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 6. Your Rights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">6</span>
                  {t('Your Rights')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('You have certain rights regarding your personal information. We are committed to respecting and protecting these rights.')}
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-blue-600">1</span>
                        </div>
                        <div>
                          <h4 className="font-medium">{t('Access')}</h4>
                          <p className="text-sm text-muted-foreground">{t('Request a copy of your personal data')}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-blue-600">2</span>
                        </div>
                        <div>
                          <h4 className="font-medium">{t('Rectification')}</h4>
                          <p className="text-sm text-muted-foreground">{t('Correct inaccurate or incomplete data')}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-green-600">3</span>
                        </div>
                        <div>
                          <h4 className="font-medium">{t('Deletion')}</h4>
                          <p className="text-sm text-muted-foreground">{t('Request deletion of your personal data')}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-green-600">4</span>
                        </div>
                        <div>
                          <h4 className="font-medium">{t('Portability')}</h4>
                          <p className="text-sm text-muted-foreground">{t('Receive your data in a structured format')}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 7. Data Retention */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">7</span>
                  {t('Data Retention')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('We retain your personal information only as long as necessary for the purposes outlined in this privacy policy, unless a longer retention period is required by law.')}
                  </p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-medium text-blue-900 mb-2">{t('Account Data')}</h4>
                      <p className="text-blue-800 text-sm">{t('Retained while account is active')}</p>
                      <p className="text-blue-700 text-xs">{t('Deleted upon account closure')}</p>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-medium text-green-900 mb-2">{t('Transaction Data')}</h4>
                      <p className="text-green-800 text-sm">{t('Retained for 7 years')}</p>
                      <p className="text-green-700 text-xs">{t('Legal and tax compliance')}</p>
                    </div>
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <h4 className="font-medium text-purple-900 mb-2">{t('Marketing Data')}</h4>
                      <p className="text-purple-800 text-sm">{t('Retained for 2 years')}</p>
                      <p className="text-purple-700 text-xs">{t('Consent-based retention')}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 8. International Data Transfers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">8</span>
                  {t('International Data Transfers')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t('Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards to protect your personal information.')}
                </p>
              </CardContent>
            </Card>

            {/* 9. Changes to Privacy Policy */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">9</span>
                  {t('Changes to Privacy Policy')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t('We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on our website and updating the "Last updated" date.')}
                </p>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-center">{t('Privacy Questions?')}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6">
                  {t('If you have any questions about this Privacy Policy or our data practices, please contact us.')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-medium">{t('Privacy Officer')}</p>
                    <p className="text-muted-foreground">privacy@kalamitra.in</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="font-medium">{t('Data Protection')}</p>
                    <p className="text-muted-foreground">dpo@kalamitra.in</p>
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

export default Privacy;