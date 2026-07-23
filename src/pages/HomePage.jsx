import SEO from '../components/ui/SEO';
import { Hero, TrustStrip, Differentiator, AboutSection, ProcessSection, GallerySection, TestimonialsSection, ServiceAreaSection, ServicesSection, FAQSection, FinalCTASection } from '../components/sections/HomeSections';
import { siteConfig } from '../config/siteConfig';

export default function HomePage() {
  const schema = [{
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.siteName,
    url: siteConfig.baseUrl,
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    address: siteConfig.address,
    description: siteConfig.shortDescription,
    areaServed: ['Roanoke, VA', 'Salem, VA', 'Vinton, VA', 'Blacksburg, VA'],
    serviceType: ['Plumbing repair', 'Drain cleaning', 'Water heater service', 'Emergency plumbing']
  }];

  return (
    <>
      <SEO schema={schema} />
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <Differentiator />
      <AboutSection />
      <ProcessSection />
      <GallerySection />
      <TestimonialsSection />
      <ServiceAreaSection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
