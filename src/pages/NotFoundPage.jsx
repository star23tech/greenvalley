import SEO from '../components/ui/SEO';
import ButtonLink from '../components/ui/ButtonLink';
import { siteConfig } from '../config/siteConfig';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <SEO title="Page Not Found | Smith's Plumbing" path="/404" />
      <div className="container narrow centered">
        <p className="eyebrow">404 Error</p>
        <h1>Page Not Found</h1>
        <p>The page you requested could not be found. Use one of the links below to continue.</p>
        <div className="button-row button-row--center">
          <ButtonLink to="/">Home</ButtonLink>
          <ButtonLink to="/services" variant="secondary">Services</ButtonLink>
          <ButtonLink href={siteConfig.phoneHref} variant="secondary">{siteConfig.ctas.call}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
