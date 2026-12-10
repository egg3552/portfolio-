export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDeepDivePoint {
  title: string;
  detail: string;
}

export interface ServiceDeepDive {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  points: ServiceDeepDivePoint[];
}

export interface ServicePage {
  slug: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  introduction: string;
  directAnswer: string;
  audienceTitle: string;
  audienceDescription: string;
  outcomes: string[];
  deliverables: string[];
  process: ServiceStep[];
  deepDive?: ServiceDeepDive;
  proofSlugs: string[];
  investmentLabel: string;
  investmentDescription: string;
  boundaryNote: string;
  startingPriceGbp?: number;
  faqs: ServiceFaq[];
  relatedServiceSlugs: string[];
  relatedGuideSlugs: string[];
  updatedAt: string;
}

export const services: ServicePage[] = [
  {
    slug: 'web-app-development',
    shortTitle: 'Web app development',
    metaTitle: 'Custom Web Application Development UK',
    metaDescription:
      'Custom web application development for UK businesses from £2,500 — customer portals, booking systems, SaaS MVPs, databases and full code ownership.',
    eyebrow: 'Custom web application development',
    title: 'Web applications built around real business workflows.',
    introduction:
      'Bring bookings, customer accounts and day-to-day operations into one browser-based product. I design the screens, build the backend and connect the tools your team already uses.',
    directAnswer:
      'M.A. Studio builds custom web applications, customer portals, booking systems and internal dashboards directly with founder Matthew Alden using TypeScript, React, Next.js, Django and PostgreSQL. Starter web apps begin at £2,500 (~$3,200 USD), expanded multi-role builds at £5,000, and platforms at £10,000+ — starting with a free concept mockup and transferring 100% custom code ownership.',
    audienceTitle: 'For products and internal systems that need to do real work',
    audienceDescription:
      'This service suits customer portals, booking systems, staff tools, document platforms and software products whose requirements go beyond a standard website.',
    outcomes: [
      'A clearly scoped product with defined users, permissions and workflows',
      'Secure server-side behaviour rather than interface-only restrictions',
      'Maintainable application and database architecture',
      'A responsive product that can be deployed and used in production',
    ],
    deliverables: [
      'Product discovery, workflow mapping and written scope',
      'Bespoke responsive user experience and interface design',
      'Authentication, permissions and server-side validation where required',
      'Database design, dashboards, integrations and agreed automation',
      'Testing, production deployment and public-page SEO',
      'Search-engine blocking for private account and administration areas',
    ],
    process: [
      {
        title: 'Define the product boundary',
        description:
          'Turn the business need into named users, principal tasks, data requirements, integrations and acceptance criteria.',
      },
      {
        title: 'Design the workflow',
        description:
          'Plan the information architecture and interface around the shortest safe route through each important task.',
      },
      {
        title: 'Build and verify',
        description:
          'Implement the frontend, backend, data model and permissions, then test the behaviours that protect the workflow.',
      },
      {
        title: 'Deploy and hand over',
        description:
          'Release the agreed product, validate production behaviour and transfer the custom code after final payment.',
      },
    ],
    deepDive: {
      eyebrow: 'UK engineering standards',
      heading: 'Custom web application development built to stay maintainable.',
      paragraphs: [
        'UK businesses searching for custom web application development rarely want fragile prototypes or bloated agency stacks. M.A. Studio builds browser-based software with clean TypeScript, React, Next.js, Python/Django and PostgreSQL foundations so your product remains fast, auditable and easy to extend.',
        'Whether you are launching a customer portal, bespoke booking system or subscription SaaS MVP, every build enforces authentication and permissions on the server, separates public SEO pages from private logged-in areas, and hands over 100% of your custom source code.',
      ],
      points: [
        {
          title: 'Customer portals & booking systems',
          detail:
            'Replace scattered emails and spreadsheets with structured job requests, appointment tracking, file uploads and client dashboards.',
        },
        {
          title: 'SaaS MVPs & subscription products',
          detail:
            'Ship a clean version one with Stripe checkout, role-based permissions, relational PostgreSQL data and room to grow.',
        },
        {
          title: 'Server-side security & UK compliance',
          detail:
            'Access controls live at the API and database boundary, and private account routes are kept out of Google Search.',
        },
        {
          title: 'Direct UK founder delivery',
          detail:
            'Work straight with Matthew Alden from written scope to launch — without agency layers or open-ended hourly retainers.',
        },
      ],
    },
    proofSlugs: ['meridian-fieldops', 'fieldflow-property-care', 'soundsgood'],
    investmentLabel: 'From £2,500',
    investmentDescription:
      'Starter applications begin at £2,500. Expanded applications begin at £5,000 and complex platforms at £10,000, with every final price tied to a written scope.',
    boundaryNote:
      'A starting price is not a promise of unlimited functionality. User roles, workflows, integrations, payments, data sensitivity, infrastructure and support requirements all affect the final scope and quote.',
    startingPriceGbp: 2500,
    faqs: [
      {
        question: 'What technology stack do you use for custom web applications?',
        answer:
          'Projects are built with proven modern technologies including TypeScript, React, Next.js, Python/Django and PostgreSQL, chosen around your workflows, maintainability and hosting preferences.',
      },
      {
        question: 'Will my web application work on mobile phones and tablets?',
        answer:
          'Yes. Every web application is designed responsively for desktop, tablet and mobile browsers so customers and staff can complete tasks smoothly on any device.',
      },
      {
        question: 'Do I own the source code once the web app is launched?',
        answer:
          'Yes. Complete ownership of the custom application code transfers to you after final payment, and managed hosting remains completely optional.',
      },
      {
        question: 'How do you keep private customer portals out of Google Search?',
        answer:
          'Public marketing pages are configured for search visibility while authenticated dashboards, account pages and admin routes are protected server-side and blocked from indexing.',
      },
    ],
    relatedServiceSlugs: ['ios-app-development', 'android-app-development', 'tailored-seo'],
    relatedGuideSlugs: [
      'custom-internal-software-vs-spreadsheets',
      'bespoke-booking-system-vs-off-the-shelf-saas',
      'how-much-does-a-custom-web-app-cost-uk',
    ],
    updatedAt: '2026-12-09',
  },
  {
    slug: 'ios-app-development',
    shortTitle: 'iOS app development',
    metaTitle: 'Custom iOS App Development UK',
    metaDescription:
      'Custom iPhone and iPad app development for UK founders and businesses — screen design, backend APIs, TestFlight beta builds and App Store release.',
    eyebrow: 'iOS app development',
    title: 'Bring your service to iPhone.',
    introduction:
      'Let customers book an appointment, manage their membership or pick up where they left off on the web. We design the iPhone experience around the task they want to finish.',
    directAnswer:
      'M.A. Studio designs and builds custom iOS and iPadOS apps directly with Apple App Store publisher Matthew Alden (Frostoji & SoundsGood Travel) — including backend API integration, TestFlight beta builds, StoreVet App Review preflight checks, App Store submission under your own Apple Developer account (£79/yr), and 100% custom code ownership.',
    audienceTitle: 'For services customers return to',
    audienceDescription:
      'An iOS app makes sense when customers have a reason to keep it on their phone. Together we identify that reason and decide what belongs in the first release.',
    outcomes: [
      'A clear path from first launch to the main task',
      'An iPhone interface that accommodates larger text and different screen sizes',
      'A working build you can share with invited testers',
    ],
    deliverables: [
      'Screen designs for onboarding and the agreed customer journeys',
      'Connections to the accounts, data and services your app needs',
      'TestFlight builds and checks on the agreed iPhone versions',
      'App Store listing preparation, submission support and code handover',
    ],
    process: [
      {
        title: 'Map the journey',
        description:
          'Choose the first task a customer should be able to complete on their phone.',
      },
      {
        title: 'Try the screens',
        description:
          'Review navigation, forms and permissions before connecting the backend.',
      },
      {
        title: 'Test on iPhone',
        description:
          'Invite testers through TestFlight and review how the app behaves with real inputs.',
      },
      {
        title: 'Submit for review',
        description:
          'Prepare screenshots, privacy information and a release build for your developer account.',
      },
    ],
    deepDive: {
      eyebrow: 'Published App Store experience',
      heading: 'Custom iOS app development built to pass Apple App Review cleanly.',
      paragraphs: [
        'Many mobile builds stall at the final hurdle because of avoidable App Store rejections — missing privacy manifests, unclear subscription disclosures, account deletion requirements or untested iPad layouts. Matthew Alden has shipped both Frostoji Kaomoji Keyboard and SoundsGood Travel on the Apple App Store and built StoreVet, an open-source App Store preflight CLI.',
        'Whether you need a customer-facing iPhone app or an iPad companion tied into an existing internal portal, every engagement starts with a free concept mockup, clear TestFlight test builds and full code handover under your own Apple Developer account.',
      ],
      points: [
        {
          title: 'Universal iPhone & iPad layouts',
          detail:
            'Responsive Apple interfaces engineered for Dynamic Type, safe areas and real device ergonomics.',
        },
        {
          title: 'Shared backend & account sync',
          detail:
            'Connect your iOS app cleanly to existing APIs, PostgreSQL databases or Stripe/App Store entitlements.',
        },
        {
          title: 'App Review preflight checks',
          detail:
            'Audited against Apple Review Guidelines (PrivacyInfo.xcprivacy, Restore Purchases, account deletion and usage strings) before upload.',
        },
        {
          title: 'Direct Apple Developer ownership',
          detail:
            'Published directly under your company Apple Developer Program account so you own the listing, analytics and payouts.',
        },
      ],
    },
    proofSlugs: ['frostoji', 'soundsgood-travel', 'storevet'],
    investmentLabel: 'Quoted for your iOS release',
    investmentDescription:
      'The quote sets out the screens, backend work, supported devices and release support for your first version.',
    boundaryNote:
      'Apple reviews submissions. We agree a target submission date and plan for review feedback before scheduling the public launch.',
    faqs: [
      {
        question: 'Do I need my own Apple Developer account to publish on the App Store?',
        answer:
          'Yes. Publishing under your own Apple Developer Program account (£79/year) ensures your business owns the App Store listing, reviews, analytics and subscription payouts directly.',
      },
      {
        question: 'Can we test the iPhone app before it goes live on the App Store?',
        answer:
          'Yes. Before App Store submission, you receive TestFlight builds so you and invited testers can try the app on real iPhones and iPads.',
      },
      {
        question: 'Can you connect an iOS app to our existing website or backend?',
        answer:
          'Yes. Your iPhone app can integrate with an existing API or share a new backend and database built alongside a web dashboard.',
      },
    ],
    relatedServiceSlugs: ['android-app-development', 'web-app-development'],
    relatedGuideSlugs: [
      'how-to-tell-how-much-an-app-costs',
      'how-much-does-it-cost-to-build-an-app-uk',
      'web-app-vs-mobile-app-for-small-business',
    ],
    updatedAt: '2026-12-09',
  },
  {
    slug: 'android-app-development',
    shortTitle: 'Android app development',
    metaTitle: 'Custom Android App Development UK',
    metaDescription:
      'Custom Android app development for UK businesses — customer apps and mobile field tools with backend sync, device testing and Google Play launch.',
    eyebrow: 'Android app development',
    title: 'Build for the Android devices your users carry.',
    introduction:
      'A field team might need to photograph a completed job. A customer might need to check its status. We design the app and connect it to the records that keep both sides up to date.',
    directAnswer:
      'M.A. Studio builds custom Android apps for customer services and mobile field teams — including offline-aware workflows, shared PostgreSQL/API sync, targetSdk 35+ manifest auditing via StoreVet, Google Play Console internal/closed testing tracks, and full source-code handover under your own Google Play account ($25 one-off).',
    audienceTitle: 'For customer services and teams on the move',
    audienceDescription:
      'Start with where the work happens. The mix of phones, tablets and network coverage helps determine the right layout, permissions and data handling.',
    outcomes: [
      'An interface sized for the devices your users rely on',
      'Clear feedback when a connection drops or a permission is declined',
      'A tested release candidate for your Google Play account',
    ],
    deliverables: [
      'Task flows and layouts for the agreed phones or tablets',
      'Integration with existing services or a new backend scoped for the app',
      'Checks for navigation, permissions and interruptions during key tasks',
      'Google Play testing builds, release preparation and code handover',
    ],
    process: [
      {
        title: 'Choose the devices',
        description:
          'Identify who uses the app, which devices they carry and where they use them.',
      },
      {
        title: 'Build the core task',
        description:
          'Connect the screens to the data a user needs to complete one journey end to end.',
      },
      {
        title: 'Run a test release',
        description:
          'Share a build with your testers and exercise the agreed device and network conditions.',
      },
      {
        title: 'Prepare the rollout',
        description:
          'Complete listing materials and data disclosures with you, then submit through Play Console.',
      },
    ],
    deepDive: {
      eyebrow: 'Production Android delivery',
      heading: 'Android app development for UK field teams and customer services.',
      paragraphs: [
        'Android dominates field-service fleets and carries massive reach across consumer markets, yet fragmentation across screen sizes, network reliability and Google Play targetSdk 35+ policy requirements routinely trips up rushed builds.',
        'M.A. Studio builds dependable Android apps connected to clean server-side APIs — audited for manifest security, restricted permissions and Play Console testing tracks before rollout so your release ships smoothly.',
      ],
      points: [
        {
          title: 'Field-ready offline resilience',
          detail:
            'Graceful handling of patchy mobile signal, photo uploads, form retries and clear sync states.',
        },
        {
          title: 'Google Play Console readiness',
          detail:
            'Structured around targetSdk >= 35, Data Safety disclosures, R8 release builds and Play internal/closed testing tracks.',
        },
        {
          title: 'Shared web + Android + iOS architecture',
          detail:
            'Pair your Android app with an internal operations dashboard and iPhone app backed by one PostgreSQL database.',
        },
        {
          title: '100% custom code handover',
          detail:
            'Full source repository ownership transfers to your business after final payment, with zero vendor lock-in.',
        },
      ],
    },
    proofSlugs: ['storevet', 'fieldflow-property-care'],
    investmentLabel: 'Quoted for your Android release',
    investmentDescription:
      'Device coverage, integrations and features such as offline access determine the scope and price.',
    boundaryNote:
      'Testing and review requirements depend on the Google Play account and release. We include these steps in the launch plan.',
    faqs: [
      {
        question: 'Can Android apps handle poor mobile signal for field engineers?',
        answer:
          'Yes. Where field teams work in patchy signal areas, we design clear offline states, retry feedback and clean synchronisation into the written scope from the start.',
      },
      {
        question: 'How does Google Play testing and release work?',
        answer:
          'We distribute test builds through Google Play Console testing tracks so your team can test on their actual Android phones and tablets before production rollout.',
      },
      {
        question: 'Can we launch on both Android and iOS together?',
        answer:
          'Yes. We can scope a single-platform first release or build Android and iOS together connected to a shared backend and web administration dashboard.',
      },
    ],
    relatedServiceSlugs: ['ios-app-development', 'web-app-development'],
    relatedGuideSlugs: [
      'how-to-tell-how-much-an-app-costs',
      'how-much-does-it-cost-to-build-an-app-uk',
      'web-app-vs-mobile-app-for-small-business',
    ],
    updatedAt: '2026-12-09',
  },
  {
    slug: 'bespoke-websites',
    shortTitle: 'Bespoke websites',
    metaTitle: 'Bespoke Websites UK | £500 Custom Design',
    metaDescription:
      'Fast bespoke websites for UK businesses for £500 fixed — up to 5 custom-coded pages, tailored technical SEO, Core Web Vitals speed and full ownership.',
    eyebrow: 'Bespoke website design and development',
    title: 'Business websites built around what you actually sell.',
    introduction:
      'A brochure website should make the business easy to understand, establish trust quickly, and give the right visitor a clear next step. M.A. Studio designs and develops every site from a blank canvas rather than adapting a restrictive template.',
    directAnswer:
      'M.A. Studio’s bespoke business website package delivers up to five custom-coded public pages for a £500 fixed introductory scope — including responsive desktop and mobile design, tailored technical SEO, fast Core Web Vitals, 30 days of bug-fix support and 100% custom code ownership with optional £19/month hosting.',
    audienceTitle: 'For focused businesses that need a credible online presence',
    audienceDescription:
      'This service suits independent businesses, professional practices and early-stage companies that need a clear public website without the complexity of a full application.',
    outcomes: [
      'A distinctive design shaped around the brand and commercial offer',
      'Clear service, trust and enquiry journeys across every public page',
      'Responsive delivery for mobile, tablet and desktop',
      'A fast, maintainable codebase without website-builder lock-in',
    ],
    deliverables: [
      'Up to five agreed public-facing pages at the introductory package scope',
      'Information architecture, page hierarchy and conversion-focused calls to action',
      'Completely bespoke responsive interface design and development',
      'Contact forms and agreed essential business functionality',
      'Tailored on-page and technical SEO foundations',
      'Production deployment, launch checks and 30 days of bug-fix support',
    ],
    process: [
      {
        title: 'Scope the offer',
        description:
          'Define the audience, services, proof, page requirements and principal enquiry journey before design begins.',
      },
      {
        title: 'Structure the content',
        description:
          'Map each page to a clear purpose, search intent and next action so the website is useful rather than decorative.',
      },
      {
        title: 'Design and build',
        description:
          'Create the responsive interface and production code around the agreed brand, content and functional requirements.',
      },
      {
        title: 'Test and launch',
        description:
          'Check accessibility, responsive behaviour, metadata, links and deployment before the agreed release.',
      },
    ],
    deepDive: {
      eyebrow: 'Bespoke website design UK',
      heading: 'Why UK businesses choose a fast bespoke website over templates.',
      paragraphs: [
        'If you are wondering who can build a bespoke website for your business without charging £5,000+ or trapping you in monthly website-builder fees, M.A. Studio bridges the gap. Every site is designed and coded around what you actually sell — for accountants, solicitors, hospitality venues, trades and independent companies across the UK.',
        'Instead of shipping a heavy WordPress theme packed with fragile plugins, you get lean static HTML, local WebP assets, crisp mobile ergonomics, clean JSON-LD schema and full ownership of your custom code after final payment.',
      ],
      points: [
        {
          title: 'Fast load speeds & Core Web Vitals',
          detail:
            'Minimal JavaScript, optimised WebP photography and immediate hero rendering help both visitors and Google rankings.',
        },
        {
          title: 'Built around UK commercial search intent',
          detail:
            'Page titles, headings, internal links and structured data match what your UK buyers search for.',
        },
        {
          title: 'Zero website-builder lock-in',
          detail:
            'No recurring Wix or Squarespace platform fees — host anywhere you choose or opt into £19/month managed hosting.',
        },
        {
          title: 'Clear £500 fixed introductory scope',
          detail:
            'Up to five agreed public pages, contact journeys, tailored SEO foundations and 30 days of post-launch bug fixes.',
        },
      ],
    },
    proofSlugs: [
      'northbridge-accountancy',
      'ashworth-hale-solicitors',
      'luna-stone-cafe',
    ],
    investmentLabel: '£500 fixed introductory price',
    investmentDescription:
      'The package covers a completely bespoke website of up to five agreed public-facing pages. Hosting and domain management remain optional.',
    boundaryNote:
      'The 48-hour option applies only to an agreed brochure-site scope after the brief, content, assets and kickoff approval are complete. E-commerce, accounts, complex integrations and application workflows require a separately scoped web app.',
    startingPriceGbp: 500,
    faqs: [
      {
        question: 'Who can build a bespoke website for my UK business without template lock-in?',
        answer:
          'M.A. Studio designs and builds custom-coded UK business websites directly with founder Matthew Alden for a £500 fixed introductory scope (up to five pages), with complete code ownership transferred after final payment.',
      },
      {
        question: 'What is included in the £500 bespoke business website package?',
        answer:
          'Up to five agreed public-facing pages, bespoke mobile-and-desktop design and code, contact enquiries, tailored on-page and technical SEO foundations, launch checks and 30 days of bug-fix support.',
      },
      {
        question: 'Am I locked into monthly hosting fees?',
        answer:
          'No. Custom code transfers to you after final payment. You can host the site yourself or choose optional managed website hosting for £19 per month.',
      },
      {
        question: 'Why choose a bespoke website over Wix or Squarespace?',
        answer:
          'A custom-coded website avoids template sameness, loads faster with cleaner Core Web Vitals, gives full control over technical SEO and structured data, and never locks your site into a proprietary platform.',
      },
    ],
    relatedServiceSlugs: ['tailored-seo', 'web-app-development'],
    relatedGuideSlugs: [
      'how-to-choose-a-bespoke-website-uk',
      'bespoke-website-vs-wix-squarespace-wordpress',
      'technical-seo-checklist-for-uk-small-business-websites',
    ],
    updatedAt: '2026-12-05',
  },
  {
    slug: 'tailored-seo',
    shortTitle: 'Tailored SEO',
    metaTitle: 'Tailored SEO & Custom SEO Roadmaps UK',
    metaDescription:
      'Tailor-made SEO solutions and custom SEO roadmaps for UK websites & web apps — search intent mapping, technical SEO, schema and Search Console setup.',
    eyebrow: 'SEO for bespoke digital products',
    title: 'SEO shaped around the product, audience and commercial goal.',
    introduction:
      'Useful SEO starts with what the business sells and what a qualified customer is trying to find. M.A. Studio maps that intent to the public site structure, content and technical implementation instead of applying the same keyword checklist to every project.',
    directAnswer:
      'M.A. Studio builds tailored technical SEO and custom SEO roadmaps directly into every public-facing web application and website — covering commercial query mapping, unique titles and meta descriptions, self-referencing canonicals, XML sitemaps, valid JSON-LD structured data, private-route noindex protection and Google Search Console handover.',
    audienceTitle: 'For public pages that need to be understood and discovered',
    audienceDescription:
      'The tailored SEO foundation is included in every agreed public-facing build. It applies to brochure websites and the public marketing pages of web applications; private dashboards should stay out of search results.',
    outcomes: [
      'A page structure aligned with real services and relevant search intent',
      'Clear titles, headings, summaries and internal links for people and crawlers',
      'Correct canonicals, crawl rules, sitemap entries and structured data',
      'A measurable foundation that can be improved using search and enquiry data',
    ],
    deliverables: [
      'Audience, offer and search-intent discovery for the agreed public scope',
      'Page mapping, URL planning and internal-link structure',
      'Tailored titles, descriptions, headings, image text and calls to action',
      'Canonical URLs, robots directives, XML sitemap and relevant structured data',
      'Indexing protection for private dashboards and account pages',
      'Search Console handover guidance and launch verification',
    ],
    process: [
      {
        title: 'Understand commercial intent',
        description:
          'Identify the profitable services, ideal customers and questions the public pages genuinely need to answer.',
      },
      {
        title: 'Map intent to pages',
        description:
          'Give each important topic a useful destination instead of forcing unrelated searches onto one generic page.',
      },
      {
        title: 'Implement the foundation',
        description:
          'Build the visible content and technical signals together so metadata accurately reflects what the visitor can read.',
      },
      {
        title: 'Measure and refine',
        description:
          'Use indexing, query and qualified-enquiry data to decide what deserves improvement after launch.',
      },
    ],
    deepDive: {
      eyebrow: 'Custom SEO roadmap',
      heading: 'Tailor-made SEO solutions built into the architecture from day one.',
      paragraphs: [
        'Generic monthly SEO packages often bolt blog spam onto a slow, poorly structured site. M.A. Studio builds a custom SEO roadmap directly around your UK commercial offer, technical architecture and Google Search Console telemetry.',
        'Every public page is mapped to real buyer queries — from high-intent service pages and sector landing pages to helpful UK guides — while authenticated web-app portals stay safely excluded from search results.',
      ],
      points: [
        {
          title: 'Commercial query & page mapping',
          detail:
            'Match each profitable service and buyer question to a dedicated URL instead of competing against yourself on one generic page.',
        },
        {
          title: 'Crawl, canonical & index hygiene',
          detail:
            'Clean XML sitemaps with lastmod dates, en-GB signals, self-referencing canonicals, noindex on 404/private routes and 100/100 Lighthouse SEO.',
        },
        {
          title: 'Structured data that mirrors real content',
          detail:
            'Valid JSON-LD for ProfessionalService, Service, Offer (GBP), FAQPage, Article, BreadcrumbList and SoftwareApplication.',
        },
        {
          title: 'Google Search Console iteration loop',
          detail:
            'Use real UK impressions, positions and CTR data to refine titles, expand winning clusters and turn page-2 visibility into clicks.',
        },
      ],
    },
    proofSlugs: ['mental-wellness', 'northbridge-accountancy'],
    investmentLabel: 'Included with every public-facing build',
    investmentDescription:
      'The agreed website or web-app scope includes its tailored SEO foundation. The work is tied to the product being designed and built rather than sold as a generic add-on.',
    boundaryNote:
      'No ethical provider can guarantee rankings. Ongoing content production, digital PR or link acquisition, Business Profile management and continuing monthly optimisation are separate services and are not implied by the build price.',
    faqs: [
      {
        question: 'Can you build a custom SEO roadmap for my UK website or web app?',
        answer:
          'Yes. Every public-facing build includes a tailored SEO roadmap covering search-intent page mapping, technical SEO, structured data, Core Web Vitals speed and Google Search Console setup.',
      },
      {
        question: 'Is technical SEO included with every M.A. Studio website and web app?',
        answer:
          'Yes. Every public-facing website and web application build includes tailored page structure, metadata, canonicals, XML sitemap, structured data and private-route indexing protection.',
      },
      {
        question: 'Do you set up Google Search Console?',
        answer:
          'We verify the domain or URL property, ensure robots.txt and sitemap.xml validate cleanly, and provide handover guidance so you can track indexing, impressions and queries directly.',
      },
      {
        question: 'Why don’t you promise #1 Google rankings?',
        answer:
          'Google controls rankings and no honest studio can guarantee positions. Instead, we build verifiable technical, speed and content foundations that give your site the strongest start and clear measurement.',
      },
    ],
    relatedServiceSlugs: ['bespoke-websites', 'web-app-development'],
    relatedGuideSlugs: [
      'technical-seo-checklist-for-uk-small-business-websites',
      'how-to-choose-a-bespoke-website-uk',
      'bespoke-website-vs-wix-squarespace-wordpress',
    ],
    updatedAt: '2026-12-05',
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
