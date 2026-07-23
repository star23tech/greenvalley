import SEO from '../components/ui/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SectionHeading from '../components/ui/SectionHeading';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import ContactForm from '../components/forms/ContactForm';
import FinalCTASection from '../components/sections/FinalCTASection';
import { siteConfig } from '../config/siteConfig';

export default function ContactPage() {
  return (
    <>
      <SEO title="Contact Smith's Plumbing | Roanoke VA" path="/contact" />
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <SectionHeading eyebrow="Get in Touch" title="Contact Smith's Plumbing" description="Call us for emergency plumbing, planned repairs, or a quote for your next job." level={1} />
        </div>
      </header>
      <section className="section">
        <div className="container contact-layout">
          <aside className="contact-info">
            <h2>Contact Information</h2>
            <dl>
              <dt>Phone</dt>
              <dd><a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a></dd>
              <dt>Email</dt>
              <dd><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></dd>
              <dt>Address</dt>
              <dd>{siteConfig.address}</dd>
              <dt>Hours</dt>
              <dd>{siteConfig.hours}</dd>
            </dl>
            <ImagePlaceholder aspectRatio="4 / 3" label="Smiths Plumbing service truck parked in a residential neighborhood" />
          </aside>
          <div>
            <h2>Request Service</h2>
            <p>Tell us what you need and we will follow up with the next available appointment or emergency support.</p>
            <ContactForm />
          </div>
        </div>
      </section>
      <FinalCTASection />
    </>
  );
}
