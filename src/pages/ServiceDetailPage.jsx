import { Link, useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import FAQAccordion from '../components/ui/FAQAccordion';
import FinalCTASection from '../components/sections/FinalCTASection';
import ServiceCard from '../components/cards/ServiceCard';
import NotFoundPage from './NotFoundPage';
import { services } from '../data/services';
import { faqs } from '../data/content';
import { siteConfig } from '../config/siteConfig';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) return <NotFoundPage />;

  const related = services.filter((item) => item.slug !== slug).slice(0, 3);
  const schema = [{
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.seoDescription,
    provider: { '@type': 'LocalBusiness', name: siteConfig.siteName }
  }, {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ position: 1, name: 'Home', item: siteConfig.baseUrl }, { position: 2, name: 'Services', item: `${siteConfig.baseUrl}/services` }, { position: 3, name: service.title, item: `${siteConfig.baseUrl}/services/${slug}` }]
  }];

  return (
    <>
      <SEO title={service.seoTitle} description={service.seoDescription} path={`/services/${slug}`} schema={schema} />
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Services', to: '/services' }, { label: service.title }]} />
          <h1>{service.title}</h1>
          <p>{service.shortDescription}</p>
        </div>
      </header>
      <section className="section">
        <div className="container split detail-intro">
          <div>
            <h2>Service Overview</h2>
            <p>{service.longDescription}</p>
          </div>
          <ImagePlaceholder className="service-banner" aspectRatio="4 / 3" label={service.imageLabel} />
        </div>
      </section>
      <section className="section section--alt">
        <div className="container content-grid">
          <article>
            <h2>What to Expect</h2>
            <ul className="standard-list">
              {service.whatToExpect.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
          <article>
            <h2>Benefits and Considerations</h2>
            <ul className="standard-list">
              {service.benefits.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
          <article>
            <h2>Service Details</h2>
            <ul className="standard-list">
              {service.details.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>Related Services</h2>
          <div className="services-grid">
            {related.map((item) => <ServiceCard key={item.slug} service={item} />)}
          </div>
          <p className="centered"><Link className="text-link" to="/services">View All Services</Link></p>
        </div>
      </section>
      <section className="section section--alt">
        <div className="container narrow">
          <h2>Common Questions</h2>
          <FAQAccordion items={faqs.slice(0, 4)} />
        </div>
      </section>
      <FinalCTASection />
    </>
  );
}
