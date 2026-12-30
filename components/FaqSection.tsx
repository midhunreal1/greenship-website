import Script from 'next/script';
import Section from '@/components/Section';
import Icon from '@/components/Icon';
import { faqSchema, type Faq } from '@/data/seo';

interface Props {
  id: string;
  heading: string;
  faqs: Faq[];
  background?: 'white' | 'grey';
}

// Visible FAQ accordion plus matching FAQPage JSON-LD. Answers are in the HTML
// (details/summary), so search engines and AI assistants can read them.
export default function FaqSection({ id, heading, faqs, background = 'grey' }: Props) {
  return (
    <Section background={background}>
      <Script id={`${id}-faq-schema`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-6 text-center">{heading}</h2>
        <div className="space-y-3">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none">
                <span className="font-semibold text-navy text-sm sm:text-base leading-snug">{q}</span>
                <Icon name="ChevronDown" size={14} className="text-teal-dark shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-5 border-t border-gray-100">
                <p className="text-gray-600 text-sm leading-relaxed pt-3">{a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
