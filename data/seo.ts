// SEO / AEO content for the Ecoloadmaster page and the pages that link to it.
// Claims here mirror what the site already states elsewhere (data/products.ts,
// the existing FAQ and the loadicator blog posts). Do not add certifications,
// customer names or numbers that are not already published on the site.

export type Faq = { q: string; a: string };

export const ECOLOADMASTER_SLUG = 'ecoloadmaster-loadicator-software';
export const ECOLOADMASTER_PATH = `/services/marine-software-services/${ECOLOADMASTER_SLUG}`;
export const ECOLOADMASTER_OLD_PATH = '/services/marine-software-services/ecoloadmaster';

export const ecoloadmasterSeo = {
  metaTitle: 'Ecoloadmaster Loadicator & Stability Software',
  metaDescription:
    'Ecoloadmaster is loadicator and vessel stability software, also called a ship loading computer, from Green Ship Technologies. Intact and damage stability, longitudinal strength, trim and ballast for bulk carriers, tankers, container and offshore vessels.',
  h1: 'Ecoloadmaster: Loadicator & Vessel Stability Software',
  heroDescription:
    'Ecoloadmaster is loadicator software, also known as vessel stability software or a ship loading computer. It checks stability, hull strength, trim and ballast for every loading condition before cargo is loaded.',
  intro:
    'Ecoloadmaster is the loadicator, vessel stability and ship loading computer software developed by Green Ship Technologies, Navi Mumbai. It brings intact stability, damage stability, longitudinal strength and cargo and ballast optimisation into one onboard program, configured to each vessel\'s approved stability booklet.',
  answerHeading: 'What is a loadicator (vessel stability software)?',
  answer:
    'A loadicator is onboard software that calculates a vessel\'s stability, trim and hull strength for a given cargo and ballast condition. It is also called vessel stability software, ship stability software, a ship loading computer or ship loading software. Officers use it to check a loading plan against stability and strength limits before and during cargo operations. Ecoloadmaster is Green Ship Technologies\' loadicator, covering intact stability, damage stability, longitudinal strength (shear force and bending moment), trim and ballast.',
  terminologyHeading: 'Loadicator, loading computer and vessel stability software: different names for the same tool',
  terminology:
    'Loadicator, ship loading computer, loading instrument and vessel stability software are different names for onboard software that checks a ship\'s loading conditions. The name used often depends on the company, the class society or the region. Which calculations a particular ship needs depends on its type, size, build date and class rules, so confirm the requirement with the vessel\'s classification society and flag state.',
  quickFacts: [
    { label: 'Product', value: 'Ecoloadmaster, by Green Ship Technologies' },
    { label: 'Also known as', value: 'Vessel stability software, ship stability software, loadicator software, ship loading computer, ship loading software' },
    { label: 'Calculations', value: 'Intact stability, damage stability, longitudinal strength, trim and ballast, cargo plan validation' },
    { label: 'Modules', value: 'Intact Stability, Longitudinal Strength, Damage Stability, Crane, Sounding, Pipe Lay, Ullage, Deck Loading' },
    { label: 'Vessel types', value: 'Oil and chemical tankers, bulk carriers, general cargo, container and Ro/Ro vessels, offshore support and pipelay vessels' },
    { label: 'Setup', value: 'Installed on the bridge computer or a dedicated PC, configured to the vessel\'s approved stability booklet, with crew training' },
  ],
  stepsHeading: 'How a ship loading computer is used on board',
  steps: [
    { name: 'Configure to the vessel', text: 'The program is set up from the vessel\'s approved stability booklet, so hydrostatics and loading conditions match the ship.' },
    { name: 'Enter the loading condition', text: 'The officer enters cargo, ballast, fuel and stores, or loads a saved condition from the plan.' },
    { name: 'Review the results', text: 'The software shows draft, trim, GM and the GZ curve, plus shear force and bending moment, against the applicable limits.' },
    { name: 'Adjust and approve the plan', text: 'Cargo or ballast is adjusted until the condition is within limits, and the plan is saved for the voyage record.' },
  ],
  relatedLinks: [
    { href: '/blog/why-vessel-stability-software-is-critical', label: 'Why vessel stability software is critical' },
    { href: '/blog/loadicator-requirements-bulk-carriers-tankers-class-approval', label: 'Loadicator requirements for bulk carriers and tankers' },
    { href: '/services/marine-software-services', label: 'All marine software services' },
    { href: '/contact', label: 'Request an Ecoloadmaster demo' },
  ],
  faqs: [
    {
      q: 'What is a loadicator software for ships?',
      a: 'A loadicator (or loading computer) is onboard stability software that calculates vessel stability, trim, stress, and load conditions in real time. Ecoloadmaster by Green Ship Technologies is an advanced loadicator delivering class-compliant stability calculations for all vessel types.',
    },
    {
      q: 'Is a loadicator the same as vessel stability software?',
      a: 'Yes. Loadicator, ship loading computer, loading instrument and vessel stability software are different names for onboard software that calculates stability, trim and hull strength for a loading condition. What matters is which calculations the ship needs and what its class society has approved.',
    },
    {
      q: 'What is the difference between a loadicator and a loading computer?',
      a: 'In everyday shipping use there is no difference. Both terms describe the same kind of onboard tool, and some companies also call it a loading instrument.',
    },
    {
      q: 'What does Ecoloadmaster calculate?',
      a: 'Ecoloadmaster calculates intact stability (GZ curve, metacentric height, stability criteria), damage stability, longitudinal strength (shear force and bending moment), and trim and ballast, and validates cargo plans. Optional modules cover crane, sounding, pipe lay, ullage and deck loading.',
    },
    {
      q: 'Which vessel types does Ecoloadmaster support?',
      a: 'Ecoloadmaster supports bulk carriers, tankers, container ships, general cargo vessels, offshore support vessels, and more. Each installation is customised to the vessel\'s approved stability booklet.',
    },
    {
      q: 'Is Ecoloadmaster loading computer software class approved?',
      a: 'Yes. Ecoloadmaster is developed in accordance with classification society requirements and can be submitted for class approval for vessels that require an approved loading computer under their flag or class rules.',
    },
    {
      q: 'Does my ship need an approved loading computer?',
      a: 'It depends on the ship type, size, build date and class rules. For example, SOLAS requires bulk carriers of 150 metres or more in length to carry a loading instrument that can calculate shear forces and bending moments. Confirm the requirement for your vessel with its classification society and flag state. Our guide to loadicator requirements explains the common cases.',
    },
    {
      q: 'How is Ecoloadmaster installed on a vessel?',
      a: 'Ecoloadmaster is installed on the ship\'s bridge computer or a dedicated PC. Our team handles remote or onsite installation, calibration to the vessel\'s stability booklet, and crew training.',
    },
    {
      q: 'Can Ecoloadmaster work offline?',
      a: 'Yes. Ecoloadmaster supports offline operation, so calculations can be run on board without an internet connection.',
    },
    {
      q: 'Who develops Ecoloadmaster?',
      a: 'Ecoloadmaster is developed by Green Ship Technologies, a maritime services company in Navi Mumbai, India, established in 2009. Our naval architects, marine engineers and software engineers support implementation and training.',
    },
    {
      q: 'How do I get a demo or quote for Ecoloadmaster?',
      a: 'Use the contact page or the brochure download on this page. Share your vessel type and class society, and our team will confirm the setup and next steps.',
    },
  ] as Faq[],
};

export const homeFaqs: Faq[] = [
  {
    q: 'What does Green Ship Technologies do?',
    a: 'Green Ship Technologies is a maritime services company in Navi Mumbai, India, established in 2009. It provides marine software including the Ecoloadmaster loadicator, ship design and engineering, survey and certification, flag registration, offshore and renewable energy engineering, and ship broking and chartering.',
  },
  {
    q: 'What is Ecoloadmaster?',
    a: 'Ecoloadmaster is loadicator software, also called vessel stability software or a ship loading computer, developed by Green Ship Technologies. It calculates intact stability, damage stability, longitudinal strength, trim and ballast for a vessel\'s loading conditions.',
  },
  {
    q: 'Where is Green Ship Technologies based?',
    a: 'The head office is in CBD Belapur, Navi Mumbai, Maharashtra, India. The company serves clients across India, the Middle East, the Far East and Europe.',
  },
  {
    q: 'How can I contact Green Ship Technologies?',
    a: 'Use the contact page, email contact@greenshiptech.com, or call +91 2249700617. Support hours are Monday to Saturday, 9:00 AM to 6:00 PM IST.',
  },
];

export const servicesFaqs: Faq[] = [
  {
    q: 'What maritime services does Green Ship Technologies offer?',
    a: 'Marine software (Ecoloadmaster loadicator and custom software), ship design and engineering, survey and certification (IHM, class and statutory, pre-purchase), renewable energy and offshore engineering, ship broking and chartering, and flag registration.',
  },
  {
    q: 'Which software does Green Ship Technologies provide for ships?',
    a: 'Ecoloadmaster is our loadicator and ship loading computer software for stability and strength calculations. We also develop custom maritime software such as planned maintenance and fleet management systems.',
  },
  {
    q: 'Does Green Ship Technologies handle flag registration?',
    a: 'Yes. We prepare applications, check documents and liaise with the registry for Panama, Liberia, Palau, St. Kitts & Nevis and other open registries.',
  },
  {
    q: 'How do I request a quote for a maritime service?',
    a: 'Send your vessel details and requirement through the contact page. The team will confirm scope and next steps.',
  },
];

export const aboutFaqs: Faq[] = [
  {
    q: 'Who is Green Ship Technologies?',
    a: 'Green Ship Technologies is a marine, offshore and industrial service provider established in 2009 and headquartered in Navi Mumbai, India. Its team includes naval architects, marine engineers, master mariners, electrical and mechanical engineers and software engineers.',
  },
  {
    q: 'What markets does Green Ship Technologies serve?',
    a: 'Clients across India, the Middle East, the Far East and Europe, in sectors such as shipping, offshore, and renewable energy.',
  },
  {
    q: 'What software does Green Ship Technologies make?',
    a: 'Ecoloadmaster, a loadicator and ship loading computer for stability and strength calculations, plus bespoke maritime software development.',
  },
  {
    q: 'How long has Green Ship Technologies been operating?',
    a: 'Since 2009, which is more than 16 years of maritime service.',
  },
];

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
