import ImagePlaceholder from '../ui/ImagePlaceholder';
import ButtonLink from '../ui/ButtonLink';
import SectionHeading from '../ui/SectionHeading';
import ServicesSection from './ServicesSection';
import FAQSection from './FAQSection';
import FinalCTASection from './FinalCTASection';
import { siteConfig } from '../../config/siteConfig';
import { trustItems, processSteps, testimonials, serviceAreas } from '../../data/content';

export function Hero() {
  return (
    <section className="hero">
      <div className="container split">
        <div>
          <p className="eyebrow">Roanoke Plumbing Company</p>
          <h1>Plumbing problems fixed without the runaround</h1>
          <p className="hero-copy">Smith's Plumbing handles leaks, clogged drains, water heaters, and urgent repairs across the Roanoke Valley. You get a clear explanation and a price before work begins.</p>
          <div className="button-row">
            <ButtonLink href={siteConfig.phoneHref}>{siteConfig.ctas.call}</ButtonLink>
            <ButtonLink to="/services" variant="secondary">{siteConfig.ctas.services}</ButtonLink>
          </div>
          <div className="micro-trust">
            <span>Emergency calls answered</span>
            <span>Same-day appointments when available</span>
            <span>Local Roanoke Valley crew</span>
          </div>
        </div>
        <ImagePlaceholder className="hero-image" aspectRatio="5 / 4" label="Smiths Plumbing crew in front of service truck" />
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Trust information">
      <div className="container">
        {trustItems.map((item) => (
          <article key={item.title}>
            <span className="trust-marker" aria-hidden="true" />
            <div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FeatureList() {
  const items = [
    { title: 'We explain what failed', detail: 'You will see the problem and hear your options before deciding what to do.' },
    { title: 'We repair the cause', detail: 'The goal is to fix what is actually wrong, not sell work the house does not need.' },
    { title: 'We clean up afterward', detail: 'Floor protection and cleanup are part of the job, not an extra favor.' }
  ];

  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item.title}>
          <strong>{item.title}</strong>
          <span>{item.detail}</span>
        </li>
      ))}
    </ul>
  );
}

export function Differentiator() {
  return (
    <section className="section section--alt">
      <div className="container split split--reverse">
        <ImagePlaceholder aspectRatio="4 / 3" label="Plumber repairing a leak under a sink" />
        <div>
          <SectionHeading eyebrow="Why Choose Us" title="A plumber who tells you what is actually going on" description="We inspect the problem, show you what we found, and talk through the repair before any work begins." />
          <FeatureList />
          <ButtonLink to="/about" variant="secondary">Learn More</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="section">
      <div className="container split">
        <ImagePlaceholder aspectRatio="4 / 3" label="Smiths Plumbing crew in front of service truck" />
        <div>
          <SectionHeading eyebrow="About" title="Local plumbers who take the work personally" description="We are a small Roanoke Valley crew. The person who arrives at your door cares about the repair, your home, and whether you would call us again." />
          <FeatureList />
          <ButtonLink to="/about" variant="secondary">About Smith's Plumbing</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section process-section">
      <div className="container">
        <SectionHeading eyebrow="How It Works" title="A simple process from first call to finished repair" description="We keep the process easy so you know what to expect from the start." align="center" />
        <div className="process-grid">
          {processSteps.map((step) => (
            <article key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const entrances = ['left', 'down', 'right', 'up'];
  const captions = ['Water heater replacement in Salem', 'Kitchen drain service in Roanoke', 'Leak repair for a historic home', 'Bathroom fixture upgrade in Vinton'];

  return (
    <section className="section section--alt">
      <div className="container">
        <SectionHeading eyebrow="Featured Work" title="Plumbing jobs we handle every week" description="Whether it is a minor repair or a larger service call, we approach every visit with care and attention to detail." align="center" />
        <div className="gallery-grid">
          {[
            { label: 'Smiths Plumbing crew in front of service truck', caption: 'Team ready for local service' },
            { label: 'Plumber clearing a kitchen drain', caption: 'Kitchen drain service in Roanoke' },
            { label: 'Plumber repairing a leak under a sink', caption: 'Leak repair for a historic home' },
            { label: 'Technician inspecting a water heater', caption: 'Water heater replacement in Salem' }
          ].map((item, index) => (
            <figure key={item.caption}>
              <ImagePlaceholder aspectRatio={index === 0 ? '4 / 3' : '1 / 1'} label={item.label} entrance={entrances[index]} delay={index * 70} />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Customer Feedback" title="What customers remember about the visit" description="Good plumbing work should solve the problem without making the rest of your day harder." align="center" />
        <div className="testimonial-grid">
          {testimonials.map((testimonial, index) => (
            <blockquote className="card testimonial" key={index}>
              <span>{testimonial.rating}</span>
              <p>“{testimonial.quote}”</p>
              <footer>
                <strong>{testimonial.name}</strong>
                <small>{testimonial.detail}</small>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceAreaSection() {
  return (
    <section className="section section--alt">
      <div className="container split">
        <div>
          <SectionHeading eyebrow="Where We Work" title="Proudly serving the Roanoke Valley" description="We provide plumbing help across Roanoke, Salem, Vinton, and nearby parts of Virginia." />
          <div className="area-list">{serviceAreas.slice(0, 4).map((area) => <span key={area.title}>{area.title}</span>)}</div>
          <ButtonLink to="/service-area" variant="secondary">View Service Area</ButtonLink>
        </div>
        <ImagePlaceholder aspectRatio="4 / 3" label="Smiths Plumbing service truck in a Roanoke neighborhood" />
      </div>
    </section>
  );
}

export { ServicesSection, FAQSection, FinalCTASection };
