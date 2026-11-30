export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServicePage {
  slug: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  introduction: string;
  audienceTitle: string;
  audienceDescription: string;
  outcomes: string[];
  deliverables: string[];
  process: ServiceStep[];
  proofSlugs: string[];
  investmentLabel: string;
  investmentDescription: string;
  boundaryNote: string;
}

export const services: ServicePage[] = [
  {
    slug: 'web-app-development',
    shortTitle: 'Web app development',
    metaTitle: 'Custom Web Application Development UK',
    metaDescription:
      'Custom web application development for UK businesses, including secure accounts, dashboards, databases, workflows and production deployment.',
    eyebrow: 'Custom web application development',
    title: 'Web applications built around real business workflows.',
    introduction:
      'Bring bookings, customer accounts and day-to-day operations into one browser-based product. I design the screens, build the backend and connect the tools your team already uses.',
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
    proofSlugs: ['fieldflow-property-care', 'soundsgood'],
    investmentLabel: 'From £2,500',
    investmentDescription:
      'Starter applications begin at £2,500. Expanded applications begin at £5,000 and complex platforms at £10,000, with every final price tied to a written scope.',
    boundaryNote:
      'A starting price is not a promise of unlimited functionality. User roles, workflows, integrations, payments, data sensitivity, infrastructure and support requirements all affect the final scope and quote.',
  },
  {
    slug: 'ios-app-development',
    shortTitle: 'iOS app development',
    metaTitle: 'Custom iOS App Development UK',
    metaDescription: 'Custom iPhone apps for UK founders and businesses, from the first screen designs to TestFlight builds and App Store submission.',
    eyebrow: 'iOS app development',
    title: 'Bring your service to iPhone.',
    introduction: 'Let customers book an appointment, manage their membership or pick up where they left off on the web. We design the iPhone experience around the task they want to finish.',
    audienceTitle: 'For services customers return to',
    audienceDescription: 'An iOS app makes sense when customers have a reason to keep it on their phone. Together we identify that reason and decide what belongs in the first release.',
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
      { title: 'Map the journey', description: 'Choose the first task a customer should be able to complete on their phone.' },
      { title: 'Try the screens', description: 'Review navigation, forms and permissions before connecting the backend.' },
      { title: 'Test on iPhone', description: 'Invite testers through TestFlight and review how the app behaves with real inputs.' },
      { title: 'Submit for review', description: 'Prepare screenshots, privacy information and a release build for your developer account.' },
    ],
    proofSlugs: ['frostoji', 'soundsgood'],
    investmentLabel: 'Quoted for your iOS release',
    investmentDescription: 'The quote sets out the screens, backend work, supported devices and release support for your first version.',
    boundaryNote: 'Apple reviews submissions. We agree a target submission date and plan for review feedback before scheduling the public launch.',
  },
  {
    slug: 'android-app-development',
    shortTitle: 'Android app development',
    metaTitle: 'Custom Android App Development UK',
    metaDescription: 'Android apps for UK businesses, including customer services and field tools, with device testing and Google Play release support.',
    eyebrow: 'Android app development',
    title: 'Build for the Android devices your users carry.',
    introduction: 'A field team might need to photograph a completed job. A customer might need to check its status. We design the app and connect it to the records that keep both sides up to date.',
    audienceTitle: 'For customer services and teams on the move',
    audienceDescription: 'Start with where the work happens. The mix of phones, tablets and network coverage helps determine the right layout, permissions and data handling.',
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
      { title: 'Choose the devices', description: 'Identify who uses the app, which devices they carry and where they use them.' },
      { title: 'Build the core task', description: 'Connect the screens to the data a user needs to complete one journey end to end.' },
      { title: 'Run a test release', description: 'Share a build with your testers and exercise the agreed device and network conditions.' },
      { title: 'Prepare the rollout', description: 'Complete listing materials and data disclosures with you, then submit through Play Console.' },
    ],
    proofSlugs: ['fieldflow-property-care'],
    investmentLabel: 'Quoted for your Android release',
    investmentDescription: 'Device coverage, integrations and features such as offline access determine the scope and price.',
    boundaryNote: 'Testing and review requirements depend on the Google Play account and release. We include these steps in the launch plan.',
  },
  {
    slug: 'bespoke-websites',
    shortTitle: 'Bespoke websites',
    metaTitle: 'Bespoke Business Websites UK',
    metaDescription:
      'M.A. Studio designs and builds bespoke, responsive business websites across the UK, with tailored SEO, clear scope and no platform lock-in.',
    eyebrow: 'Bespoke website design and development',
    title: 'Business websites built around what you actually sell.',
    introduction:
      'A brochure website should make the business easy to understand, establish trust quickly, and give the right visitor a clear next step. M.A. Studio designs and develops every site from a blank canvas rather than adapting a restrictive template.',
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
  },
  {
    slug: 'tailored-seo',
    shortTitle: 'Tailored SEO',
    metaTitle: 'Tailored SEO for Websites & Web Apps UK',
    metaDescription:
      'Tailored SEO foundations for bespoke websites and public web-app pages, covering search intent, content structure, metadata and technical delivery.',
    eyebrow: 'SEO for bespoke digital products',
    title: 'SEO shaped around the product, audience and commercial goal.',
    introduction:
      'Useful SEO starts with what the business sells and what a qualified customer is trying to find. M.A. Studio maps that intent to the public site structure, content and technical implementation instead of applying the same keyword checklist to every project.',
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
    proofSlugs: ['mental-wellness', 'northbridge-accountancy'],
    investmentLabel: 'Included with every public-facing build',
    investmentDescription:
      'The agreed website or web-app scope includes its tailored SEO foundation. The work is tied to the product being designed and built rather than sold as a generic add-on.',
    boundaryNote:
      'No ethical provider can guarantee rankings. Ongoing content production, digital PR or link acquisition, Business Profile management and continuing monthly optimisation are separate services and are not implied by the build price.',
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
