export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface SolutionPage {
  slug: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  introduction: string;
  problemHeading: string;
  problemSummary: string;
  includedFeatures: string[];
  idealFor: string[];
  investmentLabel: string;
  startingPriceGbp: number;
  serviceSlug: 'web-app-development' | 'bespoke-websites';
  serviceLabel: string;
  proofSlugs: string[];
  guideSlugs: string[];
  faqs: SolutionFaq[];
  updatedAt: string;
}

export const solutions: SolutionPage[] = [
  {
    slug: 'customer-portal-development-uk',
    shortTitle: 'Customer portal development',
    metaTitle: 'Customer Portal Development UK (From £2,500)',
    metaDescription:
      'Custom UK customer portal development from £2,500 — secure logins, role-based dashboards, document access, status tracking and full code ownership.',
    eyebrow: 'UK customer portal development',
    title: 'Customer portals that cut admin and keep clients informed.',
    introduction:
      'Replace scattered email threads, attachments and manual status updates with one branded portal where customers log in, track progress, upload documents and manage requests.',
    problemHeading: 'Why UK service businesses outgrow email and spreadsheets',
    problemSummary:
      'When job updates, invoices and files live across inboxes and shared folders, staff spend hours answering routine status calls and important details slip through the cracks. A dedicated customer portal keeps both sides looking at the same live record.',
    includedFeatures: [
      'Secure email/password authentication and password recovery',
      'Separate customer and administrator views with server-side permissions',
      'Live request, order or job-status tracking visible to each client',
      'Document uploads, notes and structured activity history',
      'Transactional email notifications when key stages change',
      'Search-engine noindex protection for every private portal route',
    ],
    idealFor: [
      'Property maintenance, trades and facilities firms',
      'Accountancy, legal and B2B advisory practices',
      'Training providers, memberships and subscription services',
      'Operations teams replacing manual spreadsheet trackers',
    ],
    investmentLabel: 'From £2,500',
    startingPriceGbp: 2500,
    serviceSlug: 'web-app-development',
    serviceLabel: 'Custom web application development',
    proofSlugs: ['fieldflow-property-care', 'soundsgood'],
    guideSlugs: [
      'how-much-does-a-custom-web-app-cost-uk',
      'web-app-vs-mobile-app-for-small-business',
    ],
    faqs: [
      {
        question: 'How much does a custom customer portal cost in the UK?',
        answer:
          'A focused starter customer portal with secure login, two user roles (customer and admin), one dashboard and one core workflow starts from £2,500 at M.A. Studio, with expanded multi-role or payment-enabled portals starting from £5,000.',
      },
      {
        question: 'Are private customer accounts hidden from Google Search?',
        answer:
          'Yes. Every authenticated customer and admin route is protected by server-side access checks and blocked from search indexing, while your public marketing pages stay optimised for Google.',
      },
      {
        question: 'Can we connect the portal to existing tools or payments later?',
        answer:
          'Yes. Because you receive full ownership of the custom codebase after final payment, you can add Stripe billing, API integrations or mobile apps later without rebuilding from scratch.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    slug: 'booking-system-web-app-uk',
    shortTitle: 'Booking system web apps',
    metaTitle: 'Custom Booking System Web App UK (From £2,500)',
    metaDescription:
      'Bespoke UK booking and job-scheduling web apps from £2,500 — online requests, appointment tracking, admin dispatch dashboards and Stripe deposits.',
    eyebrow: 'UK booking & scheduling web apps',
    title: 'Bespoke booking systems built around your real workflow.',
    introduction:
      'Off-the-shelf calendar links break down as soon as you need custom intake questions, multi-stage job statuses, team scheduling or deposits. M.A. Studio builds booking web apps around how your business actually operates.',
    problemHeading: 'When generic calendar widgets stop fitting',
    problemSummary:
      'Service companies often stitch together a booking form, a spreadsheet and manual follow-up emails. A tailored booking web app connects customer intake, appointment confirmation, status tracking and admin management in one PostgreSQL-backed system.',
    includedFeatures: [
      'Structured customer booking flow tailored to your services',
      'Appointment confirmation, rescheduling and status progression',
      'Administrator scheduling and job-dispatch dashboard',
      'Customer account portal to view upcoming and past bookings',
      'Optional Stripe deposit or upfront payment collection',
      'Automated confirmation and status-update emails',
    ],
    idealFor: [
      'Property care, maintenance and local field-service teams',
      'Clinics, studios and appointment-led UK businesses',
      'Hire, inspection and multi-step service operators',
      'Businesses tired of paying per-seat SaaS booking fees',
    ],
    investmentLabel: 'From £2,500',
    startingPriceGbp: 2500,
    serviceSlug: 'web-app-development',
    serviceLabel: 'Custom web application development',
    proofSlugs: ['fieldflow-property-care'],
    guideSlugs: [
      'how-much-does-a-custom-web-app-cost-uk',
      'web-app-vs-mobile-app-for-small-business',
    ],
    faqs: [
      {
        question: 'Why build a custom booking web app instead of using Calendly?',
        answer:
          'Simple calendar tools are great for 15-minute intro calls, but they cannot model custom job states, customer portals, admin dispatch queues or business-specific pricing rules cleanly.',
      },
      {
        question: 'Can customers book on mobile phones without downloading an app?',
        answer:
          'Yes. Every booking web app is designed mobile-first for Safari and Chrome so customers can request or track a booking straight from a link.',
      },
      {
        question: 'Can we add an Android or iOS app for field staff later?',
        answer:
          'Yes. Your booking system’s relational backend and API can power companion iPhone and Android apps for engineers or drivers whenever you are ready.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    slug: 'startup-mvp-development-uk',
    shortTitle: 'Startup MVP development',
    metaTitle: 'Startup MVP App & SaaS Development UK',
    metaDescription:
      'Founder-led UK MVP development for web, iOS and Android startups. Ship a real, investable v1 with authentication, payments and full code ownership.',
    eyebrow: 'UK startup MVP development',
    title: 'Ship a real version one without agency bloat.',
    introduction:
      'As co-founder and engineer of SoundsGood and publisher of Frostoji on the App Store, I work directly with UK founders to narrow an idea to its sharpest v1, build it cleanly and get it in front of real users.',
    problemHeading: 'Built by a technical co-founder who ships real products',
    problemSummary:
      'Early-stage startups rarely need a £40,000 agency discovery phase. They need an honest written scope, rapid working builds they can test with real customers, clean architecture that does not need throwing away after launch, and complete IP ownership.',
    includedFeatures: [
      'Commercial scoping focused on the single core user loop',
      'Responsive web SaaS MVP or native-ready iOS/Android v1',
      'Authentication, relational database and Stripe or App Store billing',
      'Interactive public preview or SEO-ready landing page for organic signups',
      'TestFlight / Play Console or live production deployment',
      '100% custom-code handover after final payment with zero lock-in',
    ],
    idealFor: [
      'Non-technical UK founders validating a SaaS or marketplace',
      'Bootstrapped founders who want clear milestone pricing',
      'Pre-seed teams needing a live product for customer or investor demos',
      'Founders choosing between launching on web, iOS or Android first',
    ],
    investmentLabel: 'Web MVPs from £2,500 · Mobile quoted by scope',
    startingPriceGbp: 2500,
    serviceSlug: 'web-app-development',
    serviceLabel: 'Custom web application development',
    proofSlugs: ['soundsgood', 'frostoji', 'fieldflow-property-care'],
    guideSlugs: [
      'how-to-scope-an-mvp-without-wasting-budget',
      'freelance-app-developer-vs-uk-agency',
      'how-long-does-it-take-to-build-an-app-uk',
    ],
    faqs: [
      {
        question: 'How long does it take to build a startup MVP in the UK?',
        answer:
          'A focused starter web MVP typically takes 3–5 weeks once the written scope is agreed. Expanded SaaS products with payments and third-party APIs or mobile apps typically take 5–10 weeks.',
      },
      {
        question: 'Do I keep full intellectual property and source code ownership?',
        answer:
          'Yes. Complete ownership of the custom code transfers to your company upon final payment, so future in-house engineers or investors can inspect and extend it freely.',
      },
      {
        question: 'Should a UK startup launch a web app or an iOS/Android app first?',
        answer:
          'Unless your core feature depends on phone hardware, offline habits or iOS extensions, starting with a mobile-friendly web app usually validates demand faster and captures Google Search traffic immediately.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    slug: 'accountancy-website-design-uk',
    shortTitle: 'Accountancy website design',
    metaTitle: 'Accountancy Website Design UK (£500 Bespoke)',
    metaDescription:
      'Bespoke UK websites for accountants and bookkeepers — £500 fixed introductory package with clear service tiers, trust signals and tailored local SEO.',
    eyebrow: 'Websites for UK accountants',
    title: 'Websites for UK accountancy practices that win trust quickly.',
    introduction:
      'Prospective business clients compare accountants on clarity, credibility and responsiveness. M.A. Studio builds bespoke, fast-loading accountancy websites that explain your services and fees clearly without cold generic templates.',
    problemHeading: 'Structured around the questions UK business owners actually ask',
    problemSummary:
      'Too many accountancy websites hide core services behind stock photography and vague jargon. Your site should make compliance, tax planning, advisory tiers, onboarding steps and enquiry calls effortless to scan on mobile and desktop.',
    includedFeatures: [
      'Up to five bespoke pages (e.g. Home, Services, Pricing/Packages, About, Contact)',
      'Clear presentation of tax, bookkeeping, payroll and advisory services',
      'Restrained editorial typography that conveys accuracy and authority',
      'Tailored UK on-page and technical SEO foundations with structured data',
      'Fast static delivery with crisp Core Web Vitals and zero WordPress bloat',
      'Full custom-code ownership with optional £19/month managed hosting',
    ],
    idealFor: [
      'Independent UK chartered accountants and small practices',
      'Modern cloud bookkeepers and payroll specialists',
      'Tax advisers refreshing an outdated or slow template website',
      'New practices launching with a credible online presence from day one',
    ],
    investmentLabel: '£500 fixed introductory price',
    startingPriceGbp: 500,
    serviceSlug: 'bespoke-websites',
    serviceLabel: 'Bespoke website design and development',
    proofSlugs: ['northbridge-accountancy'],
    guideSlugs: [
      'bespoke-website-vs-wix-squarespace-wordpress',
      'technical-seo-checklist-for-uk-small-business-websites',
    ],
    faqs: [
      {
        question: 'Can I see an example of your accountancy website design work?',
        answer:
          'Yes — inspect the Northbridge Accountancy case study, a live fictional portfolio concept built to show how M.A. Studio structures services, fee clarity, FAQs and enquiry journeys for an accountancy firm.',
      },
      {
        question: 'What is included in the £500 bespoke accountancy website package?',
        answer:
          'Up to five agreed public-facing pages designed and coded from scratch, mobile-and-desktop responsiveness, enquiry pathways, tailored technical SEO, launch checks and 30 days of bug-fix support.',
      },
      {
        question: 'Could we add a private client document portal later?',
        answer:
          'Yes. Because the site is custom-built rather than trapped in Wix or Squarespace, it can be extended into a secure client portal web application whenever your practice needs one.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    slug: 'solicitor-website-design-uk',
    shortTitle: 'Solicitor website design',
    metaTitle: 'Solicitor & Law Firm Website Design UK (£500)',
    metaDescription:
      'Bespoke UK websites for solicitors and boutique law firms — £500 fixed package with plain-language practice areas, fee clarity, accessibility and SEO.',
    eyebrow: 'Websites for UK law firms',
    title: 'Plain-language websites for solicitors and boutique practices.',
    introduction:
      'People searching for legal help want reassurance, relevant practice expertise and clear fee expectations immediately. M.A. Studio designs calm, authoritative law-firm websites that turn qualified searches into direct enquiries.',
    problemHeading: 'Clarity and accessibility before legalese',
    problemSummary:
      'Visitors seeking legal representation are often stressed and browsing on a phone. Putting practice areas, transparent fixed-fee guidance, regulatory clarity and direct enquiry routes front and centre builds confidence far better than dense brochure walls of text.',
    includedFeatures: [
      'Up to five bespoke pages tailored to your core practice areas',
      'Clear layouts for fixed-fee transparency and regulatory disclosures',
      'Accessible keyboard navigation, readable contrast and fast mobile load times',
      'Tailored UK SEO foundations targeting specific legal service intent',
      'Clean semantic HTML and JSON-LD structured data without plugin bloat',
      'Complete custom-code ownership after final payment',
    ],
    idealFor: [
      'Boutique UK solicitors and specialist legal practices',
      'Consultant solicitors launching an independent presence',
      'Family, conveyancing, employment or commercial law practices',
      'Firms replacing slow, dated WordPress brochure sites',
    ],
    investmentLabel: '£500 fixed introductory price',
    startingPriceGbp: 500,
    serviceSlug: 'bespoke-websites',
    serviceLabel: 'Bespoke website design and development',
    proofSlugs: ['ashworth-hale-solicitors'],
    guideSlugs: [
      'bespoke-website-vs-wix-squarespace-wordpress',
      'technical-seo-checklist-for-uk-small-business-websites',
    ],
    faqs: [
      {
        question: 'Can I preview your legal-services website design style?',
        answer:
          'Yes — view the Ashworth & Hale Solicitors case study, a live fictional concept demonstrating editorial typography, practice-area hierarchy and fee clarity for a boutique legal practice.',
      },
      {
        question: 'Are your websites fast and accessible on mobile devices?',
        answer:
          'Yes. Every site is coded responsively with strong colour contrast, visible keyboard focus states, lightweight WebP images and clean Core Web Vitals.',
      },
      {
        question: 'Do I have to pay an ongoing agency retainer?',
        answer:
          'No. You own the custom code after final payment. Optional managed website hosting is £19/month if you want SSL, backups and uptime monitoring handled for you.',
      },
    ],
    updatedAt: '2026-12-02',
  },
  {
    slug: 'cafe-hospitality-website-design-uk',
    shortTitle: 'Café & hospitality websites',
    metaTitle: 'Café & Hospitality Website Design UK (£500)',
    metaDescription:
      'Bespoke UK websites for independent cafés, bakeries and restaurants — £500 fixed package with mobile-friendly menus, hours, location and local SEO.',
    eyebrow: 'Websites for UK cafés & hospitality',
    title: 'Hospitality websites that answer menu, hours and location in seconds.',
    introduction:
      'Hungry local customers searching on their phone do not want a sluggish PDF menu or a broken template. M.A. Studio designs warm, characterful café and restaurant websites that load instantly and drive real visits.',
    problemHeading: 'Atmosphere paired with instant practical answers',
    problemSummary:
      'Most hospitality searches happen on mobile while people are deciding where to eat or grab coffee. Presenting readable web menus, opening hours, dietary notes and directions right at the top converts local searchers into footfall.',
    includedFeatures: [
      'Mobile-first web menus (no pinching and zooming giant PDF files)',
      'Prominent opening hours, address, map directions and visit info',
      'Optimised WebP photography that showcases atmosphere without slowing mobile',
      'Up to five bespoke public pages shaped around your brand character',
      'Tailored technical SEO foundations for local UK discovery',
      'Full code ownership with optional £19/month managed hosting',
    ],
    idealFor: [
      'Independent UK coffee shops, cafés and bakeries',
      'Neighbourhood restaurants, pubs and wine bars',
      'Hospitality founders launching a new venue',
      'Venues upgrading from slow Wix/Squarespace templates or Instagram-only links',
    ],
    investmentLabel: '£500 fixed introductory price',
    startingPriceGbp: 500,
    serviceSlug: 'bespoke-websites',
    serviceLabel: 'Bespoke website design and development',
    proofSlugs: ['luna-stone-cafe'],
    guideSlugs: [
      'bespoke-website-vs-wix-squarespace-wordpress',
      'technical-seo-checklist-for-uk-small-business-websites',
    ],
    faqs: [
      {
        question: 'Can I see a live example of your café website work?',
        answer:
          'Yes — see the Luna & Stone Café case study, a deployed hospitality concept balancing warm brand direction with immediate access to menus, hours and visit details.',
      },
      {
        question: 'Why use HTML menus instead of PDF uploads?',
        answer:
          'HTML web menus load faster on mobile data, are readable for screen readers, and allow Google to index your dishes and drinks for local searches.',
      },
      {
        question: 'Could we add click-and-collect or table booking later?',
        answer:
          'Yes. Online ordering or bespoke booking workflows can be scoped as a dedicated web application upgrade whenever your venue is ready.',
      },
    ],
    updatedAt: '2026-12-02',
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}
