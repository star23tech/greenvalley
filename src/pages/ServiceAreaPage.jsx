import SEO from '../components/ui/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SectionHeading from '../components/ui/SectionHeading';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import FinalCTASection from '../components/sections/FinalCTASection';
import { serviceAreas } from '../data/content';

export default function ServiceAreaPage() {
  return (
    <>
      <SEO title="Service Area | Smith's Plumbing" path="/service-area" />
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Service Area' }]} />
          <SectionHeading eyebrow="Where We Work" title="Plumbing service across the Roanoke Valley" description="We work in homes, rental properties, restaurants, and small offices throughout Roanoke and the surrounding communities." level={1} />
        </div>
      </header>
      <section className="section">
        <div className="container split">
          <div>
            <h2>Fast local service where you need it</h2>
            <p>From city neighborhoods to surrounding communities, we respond to plumbing jobs that disrupt daily life. Our experience across the Roanoke Valley helps us understand the plumbing concerns that are common in the area.</p>
          </div>
          <ImagePlaceholder aspectRatio="4 / 3" label="Smiths Plumbing service truck parked in a neighborhood" />
        </div>
      </section>
      <section className="section section--alt">
        <div className="container">
          <h2>Areas We Serve</h2>
          <div className="three-grid">
            {serviceAreas.map((area) => (
              <article className="card card-body" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container narrow">
          <h2>Need service outside the list?</h2>
          <p>Give us a call and we will let you know whether we can help in your area and how quickly we can get there.</p>
        </div>
      </section>
      <FinalCTASection />
    </>
  );
}
