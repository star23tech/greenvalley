import SectionHeading from '../ui/SectionHeading';
import ServiceCard from '../cards/ServiceCard';
import { services } from '../../data/services';

export default function ServicesSection({ heading = 'Plumbing services for Roanoke homes and businesses', intro = true }) {
  const entrances = ['left', 'down', 'right'];

  return (
    <section className="section" id="services">
      <div className="container">
        {intro && <SectionHeading eyebrow="Our Services" title={heading} description="We handle the plumbing repairs and maintenance jobs that matter most to everyday life, from urgent leaks to routine service calls." align="center" />}
        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} entrance={entrances[index % 3]} delay={(index % 3) * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
