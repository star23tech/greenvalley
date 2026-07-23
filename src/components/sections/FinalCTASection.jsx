import ButtonLink from '../ui/ButtonLink';
import { siteConfig } from '../../config/siteConfig';

export default function FinalCTASection() {
  return (
    <section className="final-cta">
      <div className="container">
        <div>
          <p className="eyebrow">Get Started</p>
          <h2>Tell us what the plumbing is doing</h2>
          <p>Call Smith's Plumbing and describe the problem. We will help you decide whether it needs an urgent visit or a scheduled appointment.</p>
        </div>
        <div className="button-row">
          <ButtonLink href={siteConfig.phoneHref}>{siteConfig.ctas.call}</ButtonLink>
          <ButtonLink to="/contact" variant="light">Contact Us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
