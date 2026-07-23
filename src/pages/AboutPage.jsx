import SEO from '../components/ui/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SectionHeading from '../components/ui/SectionHeading';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import FinalCTASection from '../components/sections/FinalCTASection';
import { ProcessSection } from '../components/sections/HomeSections';

export default function AboutPage() {
  return (
    <>
      <SEO title="About Smith's Plumbing | Roanoke VA Plumber" path="/about" />
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'About' }]} />
          <SectionHeading eyebrow="About" title="A small plumbing company that plans to stay local" description="Smith's Plumbing serves Roanoke, Salem, Vinton, and nearby communities with repair work, drain service, and water heater help." level={1} />
        </div>
      </header>
      <section className="section">
        <div className="container split">
          <ImagePlaceholder aspectRatio="16 / 10" label="Smiths Plumbing crew in front of service truck" />
          <div>
            <h2>We want to be the plumber you call a second time</h2>
            <p>That means answering questions without talking over you, showing up with the right equipment, and being honest when a smaller repair will do the job.</p>
            <p>Most of our work comes from everyday problems: a sink that will not drain, a toilet that keeps running, a water heater that stopped heating, or a leak that appeared overnight. We take those jobs seriously because they affect how your home works.</p>
          </div>
        </div>
      </section>
      <section className="section section--alt">
        <div className="container">
          <SectionHeading title="What guides our work" description="These are the standards we bring to every job, from a quick faucet repair to a full service visit." align="center" />
          <div className="three-grid">
            <article className="card card-body">
              <h3>Prompt service</h3>
              <p>We know plumbing issues rarely wait for a convenient time, so we respond quickly and stay focused on the problem.</p>
            </article>
            <article className="card card-body">
              <h3>Clear communication</h3>
              <p>We explain the issue, the options, and the cost before the work begins so you can make the right choice.</p>
            </article>
            <article className="card card-body">
              <h3>Respect for your home</h3>
              <p>We protect your property, clean up after the job, and leave the space ready for normal use.</p>
            </article>
          </div>
        </div>
      </section>
      <ProcessSection />
      <FinalCTASection />
    </>
  );
}
