import SectionHeading from '../ui/SectionHeading';
import FAQAccordion from '../ui/FAQAccordion';
import { faqs } from '../../data/content';

export default function FAQSection({ items = faqs }) {
  return (
    <section className="section section--alt">
      <div className="container narrow">
        <SectionHeading eyebrow="Helpful Information" title="Frequently Asked Questions" description="Here are the questions we hear most often from homeowners and business owners in the Roanoke area." align="center" />
        <FAQAccordion items={items} />
      </div>
    </section>
  );
}
