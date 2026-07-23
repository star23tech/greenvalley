import SEO from '../components/ui/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';

export default function PrivacyPage() {
  return (
    <>
      <SEO title="Privacy Policy | Smith's Plumbing" path="/privacy-policy" />
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <h1>Privacy Policy</h1>
        </div>
      </header>
      <section className="section">
        <article className="container narrow legal">
          <p>Smith's Plumbing collects the information you provide through our website so we can respond to your inquiry and provide plumbing service information.</p>
          <section>
            <h2>Information We Collect</h2>
            <p>We may collect your name, phone number, email address, and the details of the plumbing request you submit through the contact form.</p>
          </section>
          <section>
            <h2>How We Use It</h2>
            <p>We use your information to reply to your request, schedule service, and follow up about your plumbing needs.</p>
          </section>
          <section>
            <h2>Sharing Information</h2>
            <p>We do not sell or rent personal information. We may share it only when required to complete a service request or comply with the law.</p>
          </section>
          <section>
            <h2>Contact</h2>
            <p>If you have questions about this policy, contact us at service@smithsplumbing.com or call (540) 555-0148.</p>
          </section>
        </article>
      </section>
    </>
  );
}
