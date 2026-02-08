import { useSearch } from '@tanstack/react-router';
import { Mail, Phone, MapPin } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { businessInfo } from '../config/businessInfo';
import InquiryForm from '../components/inquiry/InquiryForm';
import WhatsAppButton from '../components/inquiry/WhatsAppButton';
import MailtoLink from '../components/inquiry/MailtoLink';
import { buildInquiryContext, parseInquiryContext } from '../components/inquiry/inquiryContext';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactPage() {
  usePageMeta(
    'Contact Us',
    'Get in touch with Kashmir Vibes Tour & Travel Co. Call, email, or WhatsApp us to start planning your Kashmir adventure.'
  );

  const search = useSearch({ strict: false }) as Record<string, string | undefined>;
  const contextParams = parseInquiryContext(search);
  const inquiryContext = buildInquiryContext(contextParams);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-kashmir-primary/10 to-background py-20">
        <div className="container text-center">
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl">Contact Us</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We're here to help you plan your perfect Kashmir vacation. Reach out to us anytime!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="mb-6 text-2xl font-bold">Get In Touch</h2>
                <div className="space-y-6">
                  <Card>
                    <CardContent className="flex items-start gap-4 p-6">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-kashmir-primary/10">
                        <Phone className="h-6 w-6 text-kashmir-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold">Call Us</h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <a
                            href={`tel:${businessInfo.phone1}`}
                            className="block hover:text-kashmir-primary"
                          >
                            {businessInfo.phone1}
                          </a>
                          <a
                            href={`tel:${businessInfo.phone2}`}
                            className="block hover:text-kashmir-primary"
                          >
                            {businessInfo.phone2}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="flex items-start gap-4 p-6">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-kashmir-primary/10">
                        <Mail className="h-6 w-6 text-kashmir-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold">Email Us</h3>
                        <a
                          href={`mailto:${businessInfo.email}`}
                          className="block break-all text-sm text-muted-foreground hover:text-kashmir-primary"
                        >
                          {businessInfo.email}
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="flex items-start gap-4 p-6">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-kashmir-primary/10">
                        <MapPin className="h-6 w-6 text-kashmir-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold">Visit Us</h3>
                        <p className="text-sm text-muted-foreground">{businessInfo.address}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Quick Contact</h3>
                <div className="flex flex-wrap gap-3">
                  <WhatsAppButton context={inquiryContext} />
                  <MailtoLink context={inquiryContext} />
                </div>
              </div>

              {/* Map */}
              <div className="overflow-hidden rounded-lg border">
                <iframe
                  src={businessInfo.mapEmbedUrl}
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Kashmir Vibes Location"
                />
              </div>
            </div>

            {/* Inquiry Form */}
            <div>
              <h2 className="mb-6 text-2xl font-bold">Send Us a Message</h2>
              <Card>
                <CardContent className="p-6">
                  <InquiryForm prefillContext={inquiryContext} />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
