import SEO from '../components/ui/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SectionHeading from '../components/ui/SectionHeading';
import { ServicesSection } from '../components/sections/HomeSections';
import FinalCTASection from '../components/sections/FinalCTASection';

export default function ServicesPage() {
  return (
    <>
      <SEO title="Plumbing Services in Roanoke VA | Smith's Plumbing" path="/services" />
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Services' }]} />
          <SectionHeading eyebrow="What We Do" title="Repairs for the plumbing problems people actually call about" description="Leaks, clogged drains, failed water heaters, bathroom fixtures, and sewer-line trouble in homes and small businesses." level={1} />
        </div>
      </header>
      <ServicesSection intro={false} />
      <section className="section section--compact">
        <div className="container narrow centered">
          <h2>Ready for service?</h2>
          <p>Call us for a fast response in Roanoke, Salem, Vinton, and nearby communities. We will help you decide the best next step.</p>
        </div>
      </section>
      <FinalCTASection />
    </>
  );
}
