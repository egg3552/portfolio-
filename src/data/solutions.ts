export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface SolutionComparison {
  eyebrow: string;
  heading: string;
  intro: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface SolutionPage {
  slug: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  introduction: string;
  directAnswer: string;
  problemHeading: string;
  problemSummary: string;
  includedFeatures: string[];
  idealFor: string[];
  comparison?: SolutionComparison;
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
    directAnswer:
      'A custom customer portal from M.A. Studio starts at £2,500 (~$3,200 USD) and includes secure login, customer and admin roles, live status tracking, document uploads, PostgreSQL persistence, private-route noindex protection and 100% custom code ownership — previewed via a free concept mockup before any deposit.',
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
      'custom-internal-software-vs-spreadsheets',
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
    updatedAt: '2026-12-09',
  },
  {
    slug: 'booking-system-web-app-uk',
    shortTitle: 'Booking system web apps',
    metaTitle: 'Bespoke Booking System Web App UK',
    metaDescription:
      'Bespoke booking system web app development UK from £2,500 — custom intake, job dispatch dashboards, customer portals, Stripe deposits and full code ownership.',
    eyebrow: 'UK bespoke booking systems',
    title: 'Bespoke booking systems built around your real workflow.',
    introduction:
      'Off-the-shelf calendar links break down as soon as you need custom intake questions, multi-stage job statuses, team scheduling or deposits. M.A. Studio builds bespoke booking systems around how your business actually operates.',
    directAnswer:
      'M.A. Studio builds bespoke booking system web apps from £2,500 with custom service intake, multi-stage job statuses, admin dispatch dashboards, customer portals and optional Stripe deposits — eliminating recurring per-seat SaaS fees with 100% source code ownership.',
    problemHeading: 'When generic calendar widgets stop fitting',
    problemSummary:
      'Service companies often stitch together a booking form, a spreadsheet and manual follow-up emails. A tailored bespoke booking system connects customer intake, appointment confirmation, status tracking and admin dispatch in one PostgreSQL-backed web application.',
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
    comparison: {
      eyebrow: 'Build vs. off-the-shelf',
      heading: 'Bespoke booking system vs. off-the-shelf booking SaaS',
      intro:
        'Off-the-shelf scheduling tools work well for solo consultants booking simple calls. Once your team runs custom intake rules, multi-stage job statuses or staff dispatch, bespoke software removes recurring seat fees and spreadsheet workarounds.',
      caption: 'Comparison of bespoke booking systems, calendar widgets and per-seat booking SaaS',
      headers: ['Factor', 'Bespoke booking system', 'Calendar widget', 'Per-seat booking SaaS'],
      rows: [
        ['Workflow fit', 'Built around your exact job stages & dispatch', 'Fixed 1-to-1 time slots only', 'Configurable within rigid templates'],
        ['Recurring fees', '£0 per-seat fees (optional £39/mo hosting)', 'Low monthly fee', '£25–£80+ per staff seat every month'],
        ['Customer portal', 'Branded login with live job status & files', 'Confirmation email only', 'Generic third-party portal'],
        ['Code ownership', '100% owned after final payment', 'No ownership', 'Locked into vendor platform'],
      ],
    },
    investmentLabel: 'From £2,500',
    startingPriceGbp: 2500,
    serviceSlug: 'web-app-development',
    serviceLabel: 'Custom web application development',
    proofSlugs: ['meridian-fieldops', 'fieldflow-property-care'],
    guideSlugs: [
      'bespoke-booking-system-vs-off-the-shelf-saas',
      'custom-internal-software-vs-spreadsheets',
      'how-much-does-a-custom-web-app-cost-uk',
    ],
    faqs: [
      {
        question: 'Why build a bespoke booking system instead of using Calendly or off-the-shelf SaaS?',
        answer:
          'Simple calendar tools are great for 15-minute intro calls, but they cannot model custom job states, customer portals, admin dispatch queues or business-specific pricing rules cleanly without expensive per-seat SaaS tiers.',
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
    updatedAt: '2026-12-09',
  },
  {
    slug: 'startup-mvp-development-uk',
    shortTitle: 'Startup MVP development',
    metaTitle: 'MVP App Development Company UK | Founder-Led',
    metaDescription:
      'Founder-led UK MVP app development company alternative for web, iOS and Android. Ship a real v1 with auth, payments, free mockup and 100% code ownership.',
    eyebrow: 'UK MVP app development',
    title: 'Ship a real version one without agency bloat.',
    introduction:
      'Looking for an MVP app development company without £40,000 agency overheads? As co-founder of SoundsGood and publisher of Frostoji and SoundsGood Travel on the App Store, I work directly with founders to ship clean web, iOS and Android v1 builds.',
    directAnswer:
      'M.A. Studio is a founder-led alternative to traditional UK MVP app development companies — shipping focused web SaaS MVPs from £2,500 (3–5 weeks) and custom iOS/Android v1 apps with authentication, billing, a free initial concept mockup and 100% IP and codebase ownership.',
    problemHeading: 'Built by a technical co-founder who ships real products',
    problemSummary:
      'Early-stage startups and SMB product teams rarely need a bloated agency discovery phase. They need a visual concept mockup up front, an honest written scope, rapid working builds to test with real users, maintainable code and 100% IP ownership.',
    includedFeatures: [
      'Commercial scoping focused on the single core user loop',
      'Responsive web SaaS MVP or native-ready iOS/Android v1',
      'Authentication, relational database and Stripe or App Store billing',
      'Interactive public preview or SEO-ready landing page for organic signups',
      'TestFlight / Play Console or live production deployment',
      '100% custom-code handover after final payment with zero lock-in',
    ],
    idealFor: [
      'Non-technical founders validating a SaaS, portal or mobile app',
      'Established SMBs spinning out a new internal or customer product',
      'Bootstrapped teams wanting fixed milestone pricing and zero retainers',
      'Founders choosing between launching on web, iOS or Android first',
    ],
    comparison: {
      eyebrow: 'Choosing a build partner',
      heading: 'Founder-led studio vs. traditional MVP app development company',
      intro:
        'Comparing how M.A. Studio delivers a version-one product against a multi-layer UK development agency or a throwaway no-code prototype.',
      caption: 'Comparison of founder-led studio, traditional MVP app development agency and no-code prototype',
      headers: ['Criteria', 'M.A. Studio (Founder-led)', 'Traditional MVP agency', 'No-code prototype'],
      rows: [
        ['Typical v1 budget', 'Web from £2,500 · Mobile by scope', '£25,000 – £75,000+', 'Low upfront, high rebuild cost'],
        ['Who builds it', 'Directly with Matthew Alden', 'Sales lead → PM → junior devs', 'Self-built or agency contractor'],
        ['First step', 'Free concept mockup & fixed scope', 'Paid discovery workshop', 'Template assembly'],
        ['IP & code ownership', '100% custom codebase handover', 'Usually owned after full payment', 'Platform lock-in & scaling limits'],
      ],
    },
    investmentLabel: 'Web MVPs from £2,500 · Mobile quoted by scope',
    startingPriceGbp: 2500,
    serviceSlug: 'web-app-development',
    serviceLabel: 'Custom web application development',
    proofSlugs: ['soundsgood-travel', 'soundsgood', 'frostoji', 'fieldflow-property-care'],
    guideSlugs: [
      'how-to-tell-how-much-an-app-costs',
      'how-to-scope-an-mvp-without-wasting-budget',
      'freelance-app-developer-vs-uk-agency',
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
        question: 'Should a startup or SMB launch a web app or an iOS/Android app first?',
        answer:
          'Unless your core feature depends on phone hardware, offline field workflows or App Store discovery, starting with a mobile-friendly web app usually validates demand faster and captures organic search traffic immediately.',
      },
    ],
    updatedAt: '2026-12-09',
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
    directAnswer:
      'M.A. Studio builds bespoke UK accountancy websites for a £500 fixed introductory scope (up to five custom-coded pages) with clear service positioning, fee transparency, fast Core Web Vitals, tailored technical SEO and 100% custom code ownership — extendable into a private client portal later.',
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
    directAnswer:
      'M.A. Studio designs and builds bespoke UK solicitor and law-firm websites for £500 fixed (up to five custom-coded pages), combining plain-language practice areas, accessible mobile layouts, fixed-fee clarity, tailored UK SEO and complete source code ownership without WordPress bloat.',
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
    directAnswer:
      'M.A. Studio builds bespoke UK café and hospitality websites for £500 fixed (up to five custom-coded pages) featuring fast HTML web menus, prominent opening hours and directions, optimised WebP imagery, tailored local SEO and complete code ownership.',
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
  {
    slug: 'field-service-app-development',
    shortTitle: 'Field service & trades apps',
    metaTitle: 'Field Service & Trades App Development',
    metaDescription:
      'Custom field-service & trades dispatch apps from £2,500 — job scheduling, mobile engineer checklists, customer portals and 100% code ownership.',
    eyebrow: 'Field service & trades software',
    title: 'Field service dispatch and engineer apps without per-seat fees.',
    introduction:
      'Stop paying £40–£80 per van every month for bloated job-management SaaS or juggling WhatsApp groups and spreadsheets. M.A. Studio builds custom dispatch portals and mobile field apps tailored to how your engineers actually work.',
    directAnswer:
      'M.A. Studio builds custom field-service dispatch portals and mobile engineer apps from £2,500 — combining job scheduling, mobile checklists, photo capture and branded customer portals with £0 per-engineer seat fees and 100% source code ownership.',
    problemHeading: 'When trades & facilities teams outgrow WhatsApp and spreadsheets',
    problemSummary:
      'Office coordinators chase job completion photos over text messages while engineers lose paper job sheets and customers phone asking when someone will arrive. One custom web dispatch portal — paired with an optional iPhone or Android field app — keeps office, engineers and clients looking at the same live job status.',
    includedFeatures: [
      'Office dispatch dashboard with clear job-status progression (requested → scheduled → in progress → signed off)',
      'Mobile-friendly engineer view or native iOS/Android companion for checklists and photo uploads',
      'Customer portal showing confirmed visit slots, updates and completion records',
      'Role-based server-side permissions separating office admins, field staff and customers',
      'Optional Stripe invoicing, deposit collection and automated SMS/email updates',
      '100% custom code ownership with zero per-engineer seat fees after launch',
    ],
    idealFor: [
      'Property maintenance, plumbing, electrical and HVAC contractors',
      'Commercial cleaning, inspection and facilities management firms',
      'Landscaping, pest control and regional multi-van service operators',
      'Operations directors tired of rising per-seat field-service SaaS bills',
    ],
    comparison: {
      eyebrow: 'Why teams switch',
      heading: 'Custom field-service app vs. per-seat trades SaaS',
      intro:
        'Per-seat trades platforms quickly cost £8,000–£20,000+ over three years for a 15-engineer team while forcing rigid templates.',
      caption: 'Comparison of custom field-service software, per-seat trades SaaS and spreadsheets',
      headers: ['Factor', 'Custom field-service software', 'Per-seat trades SaaS', 'Spreadsheets + WhatsApp'],
      rows: [
        ['Per-van / staff fees', '£0 per seat after build', '£35–£80/engineer every month', '£0 direct, high admin leak'],
        ['Job workflow fit', 'Matches your exact checklists & sign-offs', 'Fixed generic job cards', 'Manual copying & lost photos'],
        ['Customer visibility', 'Branded live client portal', 'Generic vendor email links', 'Manual phone & email chasing'],
        ['Ownership & lock-in', '100% owned codebase', 'Rented — price hikes every year', 'Fragile manual files'],
      ],
    },
    investmentLabel: 'Web dispatch from £2,500 · Mobile quoted by scope',
    startingPriceGbp: 2500,
    serviceSlug: 'web-app-development',
    serviceLabel: 'Custom web application development',
    proofSlugs: ['meridian-fieldops', 'fieldflow-property-care', 'soundsgood-travel'],
    guideSlugs: [
      'custom-internal-software-vs-spreadsheets',
      'bespoke-booking-system-vs-off-the-shelf-saas',
      'how-to-tell-how-much-an-app-costs',
    ],
    faqs: [
      {
        question: 'How much does a custom field-service dispatch web app cost?',
        answer:
          'A starter dispatch and customer-portal web app begins at £2,500 at M.A. Studio. Expanded multi-team systems with invoicing, automated notifications or native iOS/Android field apps start from £5,000–£10,000+ depending on scope.',
      },
      {
        question: 'Can field engineers use it on both iPhone and Android?',
        answer:
          'Yes. You can start with a fast mobile browser app that works immediately on every iPhone and Android device, or scope dedicated native iOS and Android apps connected to the same PostgreSQL backend.',
      },
      {
        question: 'Can we see a visual concept of our dispatch board before committing?',
        answer:
          'Yes. Request a free concept mockup and Matthew Alden will share a tailored screen preview alongside a fixed written scope before any deposit.',
      },
    ],
    updatedAt: '2026-12-09',
  },
  {
    slug: 'clinic-booking-portal-development',
    shortTitle: 'Clinic & practice portals',
    metaTitle: 'Clinic & Practice Booking Portal Software',
    metaDescription:
      'Bespoke booking portals and client dashboards for UK clinics and practices from £2,500 — intake forms, deposits, reminders and zero seat fees.',
    eyebrow: 'Clinic & practice software',
    title: 'Custom booking and client portals for busy clinics and practices.',
    introduction:
      'Generic calendar widgets cannot handle multi-practitioner rules, pre-appointment intake questionnaires, deposits and returning client histories cleanly. Build a calm, branded portal tailored to your practice.',
    directAnswer:
      'M.A. Studio builds custom clinic and practice booking portals from £2,500 — uniting mobile booking, pre-visit intake forms, Stripe deposit capture and private client dashboards with £0 per-practitioner seat fees and full code ownership.',
    problemHeading: 'Cut reception admin and missed appointments in one system',
    problemSummary:
      'Reception teams spend hours re-entering intake forms, taking card deposits over the phone and chasing reschedules. A bespoke booking and client portal lets patients or clients book cleanly on mobile, complete intake details upfront and manage upcoming visits securely.',
    includedFeatures: [
      'Branded mobile-first booking flow tailored to practitioners, rooms or treatment durations',
      'Structured pre-visit intake forms stored cleanly in PostgreSQL',
      'Upfront Stripe deposit or cancellation-fee capture to cut no-shows',
      'Private client portal for upcoming appointments, notes and documents',
      'Practitioner & reception dashboard with role-based permissions',
      'Private portal routes blocked from search engines while public pages stay SEO-optimised',
    ],
    idealFor: [
      'Private dental, physio, osteopathy and aesthetics clinics',
      'Veterinary, wellness and specialist consultation practices',
      'Multi-practitioner studios outgrowing per-seat booking SaaS',
      'Practices wanting full ownership of their booking workflow and client portal',
    ],
    comparison: {
      eyebrow: 'Practice software comparison',
      heading: 'Bespoke clinic portal vs. generic booking SaaS',
      intro:
        'See how owning your booking and intake workflow compares against paying recurring practitioner seat fees.',
      caption: 'Comparison of bespoke clinic booking portal vs per-practitioner booking SaaS',
      headers: ['Factor', 'Bespoke clinic portal', 'Per-practitioner SaaS', 'Basic contact form'],
      rows: [
        ['Intake questionnaires', 'Built straight into booking flow', 'Paid add-on or separate tool', 'Emailed PDF / manual re-entry'],
        ['Practitioner seat fees', '£0 per practitioner after launch', '£25–£65/practitioner/month', '£0 direct, high reception hours'],
        ['Deposits & reminders', 'Direct Stripe deposits (no extra SaaS markup)', 'Often adds platform transaction fee', 'Manual phone collection'],
        ['Client experience', '100% your brand & domain', 'Redirects to third-party subdomain', 'Slow email back-and-forth'],
      ],
    },
    investmentLabel: 'From £2,500',
    startingPriceGbp: 2500,
    serviceSlug: 'web-app-development',
    serviceLabel: 'Custom web application development',
    proofSlugs: ['meridian-fieldops', 'fieldflow-property-care'],
    guideSlugs: [
      'bespoke-booking-system-vs-off-the-shelf-saas',
      'custom-internal-software-vs-spreadsheets',
      'how-much-does-a-custom-web-app-cost-uk',
    ],
    faqs: [
      {
        question: 'Can clients complete pre-appointment intake forms before arriving?',
        answer:
          'Yes. Intake questions are built directly into the booking or client portal flow so reception never re-types paper forms.',
      },
      {
        question: 'How do you keep private client records out of Google Search?',
        answer:
          'Every authenticated booking, intake and staff dashboard route is protected by server-side access checks and strict noindex headers, keeping private data completely inaccessible to crawlers.',
      },
      {
        question: 'Can we take upfront deposits via Stripe to reduce no-shows?',
        answer:
          'Yes. Stripe Checkout deposits and automated booking confirmation emails can be built cleanly into your written scope.',
      },
    ],
    updatedAt: '2026-12-09',
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}
