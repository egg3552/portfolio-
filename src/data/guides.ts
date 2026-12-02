export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  summary: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  relatedServiceSlugs: string[];
  relatedProjectSlugs: string[];
}

export const guides: Guide[] = [
  {
    slug: 'how-much-does-a-custom-web-app-cost-uk',
    title: 'How much does a custom web app cost in the UK?',
    metaTitle: 'Custom Web App Cost UK: 2026 Pricing Guide',
    metaDescription:
      'Realistic UK pricing for custom web applications, customer portals and SaaS MVPs — from £2,500 starter builds to £10,000+ platforms, plus hosting costs.',
    eyebrow: 'Pricing & scope guide',
    summary:
      'A practical breakdown of what drives custom web application pricing in the UK, how studio quotes compare with larger agencies, and what to budget after launch.',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    readingTime: '6 min read',
    sections: [
      {
        id: 'typical-uk-price-bands',
        heading: 'Typical UK price bands for custom web applications',
        paragraphs: [
          'Most UK businesses asking how much a custom web app costs are really comparing three very different scopes: a focused portal or internal tool, a multi-role commercial product with payments and integrations, or a full business platform with complex permissions and automation.',
          'At M.A. Studio, pricing is tied to a written scope rather than open-ended day rates. That lets you compare what belongs in version one against what can wait until real customers are using the software.',
        ],
        table: {
          caption: 'Indicative UK custom web application scopes and starting prices',
          headers: ['Scope tier', 'Typical starting price', 'What it usually covers'],
          rows: [
            [
              'Starter business web app',
              'From £2,500',
              'Secure login, up to two user roles, one bespoke dashboard, one core workflow, database, deployment and public-page SEO.',
            ],
            [
              'Expanded bespoke web app',
              'From £5,000',
              'Multiple roles or dashboards, Stripe payments or subscriptions, automated emails, third-party API integrations and reporting.',
            ],
            [
              'Complex business platform',
              'From £10,000',
              'Many user types, sensitive data workflows, substantial automation, custom integrations and infrastructure planned for scale.',
            ],
            [
              'Larger UK agency equivalent',
              '£15,000–£60,000+',
              'Account managers, separate design/engineering departments and multi-sprint retainers — useful for enterprise procurement, often oversized for an SME MVP.',
            ],
          ],
        },
      },
      {
        id: 'what-drives-the-quote',
        heading: 'Six factors that move a web app quote up or down',
        paragraphs: [
          'Two applications can look similar in a slide deck and cost very different amounts to build properly. Most of the difference sits behind the screens: permissions, edge cases, integrations and data rules.',
        ],
        bullets: [
          'User roles and permissions: Every extra role (for example customer, contractor, manager and administrator) multiplies the screens, tests and server-side access checks required.',
          'Workflow complexity: A linear booking request is straightforward; multi-stage approvals, rescheduling, cancellations and audit trails take more engineering.',
          'Payments and subscriptions: One-off Stripe Checkout is much quicker to implement cleanly than prorated multi-seat billing, invoices and webhook reconciliation.',
          'External integrations: Connecting cleanly to accounting software, CRMs, maps or legacy APIs depends heavily on the quality of the third-party documentation.',
          'Data migration and sensitivity: Importing messy spreadsheets or handling regulated data requires validation, encryption hygiene and stricter testing.',
          'Public vs private surfaces: Public marketing pages need technical SEO, while logged-in portals must be blocked from search engines and protected server-side.',
        ],
      },
      {
        id: 'ongoing-costs-after-launch',
        heading: 'What to budget after launch (hosting, domains and iteration)',
        paragraphs: [
          'A transparent quote separates build cost from ongoing running costs so you are never locked into an inflated monthly retainer. With a custom codebase, you should own the code after final payment and be free to host it yourself or keep managed hosting optional.',
          'For a typical UK SME web application, managed application hosting starts from around £39 per month depending on database size, file storage and traffic, while standard domain management is around £25 per year. Third-party services such as transactional email, SMS notifications or map APIs are usually billed directly to your own accounts at usage rates.',
        ],
      },
      {
        id: 'how-to-keep-version-one-focused',
        heading: 'How to keep version one affordable without cutting corners',
        paragraphs: [
          'The fastest way to waste budget is building administrative edge cases before proving the main customer workflow. Start by writing down the single job a customer or staff member must complete from start to finish — for example submitting a property-care request, booking a slot and tracking job status.',
          'Build that complete end-to-end journey properly with real authentication, clean relational data modelling and server-side validation, then expand into secondary reports and automations once real usage shows what matters most.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I own the source code for my custom web application?',
        answer:
          'Yes. At M.A. Studio, complete ownership of the custom application code transfers to you after final payment, with no proprietary website-builder lock-in.',
      },
      {
        question: 'How are payments usually structured for a UK web app project?',
        answer:
          'M.A. Studio uses staged milestones: 50% deposit before work begins, 25% after approval of the working demonstration, and 25% before launch and code handover.',
      },
      {
        question: 'Should I build a web app before an iOS or Android app?',
        answer:
          'In many cases, yes. A responsive web application reaches desktop, iPhone and Android users immediately through a browser without App Store review delays, and its backend can power native mobile apps later.',
      },
    ],
    relatedServiceSlugs: ['web-app-development', 'tailored-seo'],
    relatedProjectSlugs: ['fieldflow-property-care', 'soundsgood'],
  },
  {
    slug: 'how-much-does-it-cost-to-build-an-app-uk',
    title: 'How much does it cost to build an iOS or Android app in the UK?',
    metaTitle: 'iOS & Android App Development Cost UK Guide',
    metaDescription:
      'What UK founders should budget to design, build and publish an iOS or Android app — including store fees, TestFlight, Play Console and MVP scoping.',
    eyebrow: 'Mobile app planning',
    summary:
      'What goes into quoting a custom iPhone or Android app in the UK, from first screen flows and backend APIs to Apple App Store and Google Play release requirements.',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    readingTime: '6 min read',
    sections: [
      {
        id: 'what-makes-mobile-apps-different',
        heading: 'Why mobile app quotes depend on more than screen count',
        paragraphs: [
          'When founders ask how much it costs to build an app in the UK, the answer depends on two halves: the mobile app users install on their phone, and the backend that stores accounts, bookings, content or payments.',
          'An offline utility app that stores data on the device — like Frostoji, a published iPhone and iPad keyboard extension — has a very different technical footprint from a multi-user booking app that syncs schedules, push notifications and media across phones and an admin dashboard.',
        ],
      },
      {
        id: 'store-accounts-and-release-requirements',
        heading: 'App Store and Google Play requirements to plan early',
        paragraphs: [
          'Publishing to the Apple App Store and Google Play involves real compliance, testing and review steps that should sit inside your launch plan from day one.',
        ],
        table: {
          caption: 'Key release requirements for UK iOS and Android launches',
          headers: ['Platform', 'Developer account fee', 'Key release considerations'],
          rows: [
            [
              'Apple App Store (iOS / iPadOS)',
              '£79 / year (Apple Developer Program)',
              'TestFlight beta distribution, App Store privacy declarations, account deletion rules (if accounts exist) and human App Review.',
            ],
            [
              'Google Play (Android)',
              '$25 one-off registration',
              'Data safety disclosures, device/screen size testing and closed testing requirements for new personal developer accounts.',
            ],
          ],
        },
      },
      {
        id: 'one-platform-or-both',
        heading: 'Should you launch on iOS first, Android first, or both?',
        paragraphs: [
          'Launching on one platform first is often the sharpest way to validate demand and control early cost. Look at who actually uses your product:',
        ],
        bullets: [
          'Choose iOS first when your early UK consumer audience skews heavily towards iPhone, or when you rely on iOS-specific capabilities such as keyboard extensions or Apple subscriptions.',
          'Choose Android first when you are equipping field teams, drivers or engineers carrying rugged or company-issued Android phones and tablets.',
          'Launch both together when customers expect immediate parity — using a shared backend API so accounts and records stay in sync across web, iPhone and Android.',
        ],
      },
      {
        id: 'preparing-a-useful-mobile-brief',
        heading: 'How to get an accurate UK mobile app quote quickly',
        paragraphs: [
          'You do not need a 40-page specification to start a sensible conversation. Four concrete answers are enough to scope a first release accurately: who uses the app, the single main task they need to finish on their phone, whether it connects to an existing system or needs a new backend, and your target budget range and launch window.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Will the app be published under my own Apple and Google developer accounts?',
        answer:
          'Yes. Publishing under your own Apple Developer and Google Play Console accounts ensures you retain direct control of your app listings, reviews, subscriptions and updates.',
      },
      {
        question: 'Can I test the app on my own phone before public launch?',
        answer:
          'Yes. iOS builds are shared with invited testers via TestFlight, and Android builds are shared through Google Play testing tracks so you can verify real tasks before public rollout.',
      },
      {
        question: 'Can a mobile app share data with a web dashboard?',
        answer:
          'Yes. M.A. Studio designs and builds both sides — the mobile app for customers or field staff and the web dashboard and backend API that keeps everything synchronised.',
      },
    ],
    relatedServiceSlugs: ['ios-app-development', 'android-app-development', 'web-app-development'],
    relatedProjectSlugs: ['frostoji', 'soundsgood', 'fieldflow-property-care'],
  },
  {
    slug: 'web-app-vs-mobile-app-for-small-business',
    title: 'Web app vs mobile app: which should your UK business build first?',
    metaTitle: 'Web App vs Mobile App for UK Businesses',
    metaDescription:
      'Deciding between a custom web application and a native iOS or Android app? Use this practical UK decision guide to pick the right platform first.',
    eyebrow: 'Platform strategy',
    summary:
      'A clear, commercial comparison of browser-based web apps and native iOS/Android apps so you invest in the platform your customers or team will actually use.',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    readingTime: '5 min read',
    sections: [
      {
        id: 'start-with-usage-frequency',
        heading: 'Start with how often users return and where they are',
        paragraphs: [
          'Many businesses assume they need an App Store app when a fast, mobile-friendly web application would convert more customers at lower cost. Conversely, some teams try to force daily on-the-road workflows into a browser tab when an installed mobile app would save hours every week.',
          'The cleanest deciding test is simple: will people use your product occasionally after clicking a link, or repeatedly on the move with phone hardware and offline moments?',
        ],
        table: {
          caption: 'Web app vs mobile app decision matrix',
          headers: ['Decision factor', 'Web app wins', 'iOS / Android app wins'],
          rows: [
            [
              'Discovery & first use',
              'Customers arrive from Google Search, email links or QR codes with zero install friction.',
              'Users intentionally look for your app in the App Store or Google Play.',
            ],
            [
              'Usage frequency',
              'Occasional bookings, client portals, invoicing, admin dashboards and B2B workflows.',
              'Habitual daily use, memberships, loyalty, messaging or field jobs.',
            ],
            [
              'Device features',
              'Standard forms, responsive layouts, dashboards and Stripe checkout.',
              'Reliable offline access, camera workflows, system extensions or native notifications.',
            ],
            [
              'Updates & rollout',
              'Instant deployment to every user on desktop and mobile.',
              'App Store / Google Play review and user update cycles.',
            ],
          ],
        },
      },
      {
        id: 'real-examples-from-studio-work',
        heading: 'How this works in practice',
        paragraphs: [
          'Consider three concrete patterns from M.A. Studio’s portfolio:',
        ],
        bullets: [
          'Booking & job-management portals (like FieldFlow Property Care): A responsive web app works immediately for customers booking a visit and administrators scheduling jobs on desktop — with no app download barrier.',
          'Consumer SaaS products (like SoundsGood): Starting on the web with an interactive public preview lets people try the product from a search result or social link before signing up or installing anything.',
          'Device-native utilities (like Frostoji Kaomoji Keyboard): A system keyboard extension that works offline inside messaging apps can only exist as a native iOS/iPadOS app.',
        ],
      },
      {
        id: 'the-shared-backend-path',
        heading: 'You do not have to choose forever',
        paragraphs: [
          'When you start with a cleanly architected web application and relational database, you are not throwing work away if you later add iPhone and Android apps. Both web and mobile apps can connect to the same backend, user accounts and business logic — keeping version one lean while leaving a clear path to mobile.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a web app work smoothly on iPhone and Android phones?',
        answer:
          'Yes. Every web application M.A. Studio builds is designed responsively for mobile, tablet and desktop screens so customers can complete tasks comfortably in Safari or Chrome.',
      },
      {
        question: 'Do web apps appear in Google Search better than mobile apps?',
        answer:
          'Yes. Public web pages can be crawled and indexed directly by Google Search, driving organic traffic without paying for App Store ads, while private logged-in areas remain hidden from search.',
      },
      {
        question: 'Can we start with a web app and add an iOS or Android app later?',
        answer:
          'Yes. Starting on the web lets you validate the workflow and revenue first, then build native iOS or Android apps connected to the same backend once demand is proven.',
      },
    ],
    relatedServiceSlugs: ['web-app-development', 'ios-app-development', 'android-app-development'],
    relatedProjectSlugs: ['fieldflow-property-care', 'soundsgood', 'frostoji'],
  },
  {
    slug: 'bespoke-website-vs-wix-squarespace-wordpress',
    title: 'Bespoke business website vs Wix, Squarespace & WordPress',
    metaTitle: 'Bespoke Website vs Wix & Squarespace UK',
    metaDescription:
      'An honest UK comparison of custom-coded business websites vs Wix, Squarespace and WordPress across speed, technical SEO, ownership and 3-year cost.',
    eyebrow: 'Website comparison',
    summary:
      'When a DIY website builder is genuinely fine for a UK small business — and when a bespoke, custom-coded website delivers better speed, SEO and ownership.',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    readingTime: '5 min read',
    sections: [
      {
        id: 'honest-comparison-table',
        heading: 'How custom websites compare with template builders',
        paragraphs: [
          'Website builders like Wix, Squarespace and plugin-heavy WordPress themes exist for a good reason: they let someone put a basic site online quickly without hiring a developer. The trade-offs show up when you care about search rankings, page speed, distinctive positioning and long-term platform lock-in.',
        ],
        table: {
          caption: 'Bespoke website vs Wix, Squarespace and WordPress for UK businesses',
          headers: ['Area', 'Bespoke static/custom website', 'Wix / Squarespace / WordPress'],
          rows: [
            [
              'Design & positioning',
              'Built from a blank canvas around your exact services, proof and enquiry flow.',
              'Constrained by theme layouts shared with hundreds of other businesses.',
            ],
            [
              'Performance & Core Web Vitals',
              'Minimal HTML/CSS/JS, fast load times and clean mobile rendering by default.',
              'Often slowed by third-party scripts, heavy page builders and plugin bloat.',
            ],
            [
              'Technical SEO control',
              'Exact control over URLs, canonicals, heading hierarchy, sitemap and JSON-LD schema.',
              'Varies widely; often requires paid plugins or workarounds for clean schema and URLs.',
            ],
            [
              'Ownership & lock-in',
              'Full custom-code ownership after final payment; portable to any standard host.',
              'Proprietary builders cannot be exported; WordPress needs constant plugin & security updates.',
            ],
          ],
        },
      },
      {
        id: 'when-diy-makes-sense',
        heading: 'When a DIY builder is the right choice',
        paragraphs: [
          'If you are testing an early side-project for a weekend, need to edit ten landing pages yourself every single week with no developer involvement, or want an off-the-shelf retail store with hundreds of SKUs (where Shopify shines), a hosted platform can be the pragmatic move.',
        ],
      },
      {
        id: 'when-bespoke-wins',
        heading: 'When a £500 bespoke business website pays for itself',
        paragraphs: [
          'For UK professional practices, trades, hospitality venues and independent service businesses, your website exists to earn trust quickly and turn local or national Google searches into qualified enquiries.',
          'M.A. Studio’s £500 fixed introductory website package covers up to five agreed public-facing pages, completely bespoke responsive design, tailored on-page and technical SEO foundations, production deployment and 30 days of bug-fix support — with optional £19/month hosting and full code ownership.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I have to pay a monthly website-builder fee with a bespoke site?',
        answer:
          'No. You own the custom code after final payment and can host it yourself or choose optional managed website hosting from £19 per month.',
      },
      {
        question: 'Does a bespoke website include SEO?',
        answer:
          'Yes. Every M.A. Studio public-facing website includes tailored SEO foundations: clean URLs, titles, descriptions, headings, canonicals, XML sitemap and structured data.',
      },
      {
        question: 'Can a bespoke website grow into a web application later?',
        answer:
          'Yes. Because it is built with modern TypeScript and React/Next.js rather than a closed drag-and-drop builder, you can extend it with customer portals, bookings or dashboards later.',
      },
    ],
    relatedServiceSlugs: ['bespoke-websites', 'tailored-seo'],
    relatedProjectSlugs: ['northbridge-accountancy', 'ashworth-hale-solicitors', 'luna-stone-cafe'],
  },
  {
    slug: 'technical-seo-checklist-for-uk-small-business-websites',
    title: 'Technical SEO checklist for UK websites & web applications',
    metaTitle: 'Technical SEO Checklist for UK Websites',
    metaDescription:
      'A practical technical SEO checklist for UK businesses and founders: crawlability, private dashboard noindex rules, Core Web Vitals, schema and Search Console.',
    eyebrow: 'SEO & organic growth',
    summary:
      'The concrete technical foundations that help Google crawl, understand and rank a UK business website or SaaS marketing site — without gimmicks or keyword stuffing.',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    readingTime: '6 min read',
    sections: [
      {
        id: 'crawl-and-index-hygiene',
        heading: '1. Crawlability, canonicals and private-area protection',
        paragraphs: [
          'Before writing a single blog post, make sure search engines can reach every public page cleanly — and cannot index private customer dashboards, staging URLs or error pages.',
        ],
        bullets: [
          'Consistent canonical URLs: Pick one canonical format (HTTPS, non-www or www, consistent trailing slashes) and redirect variants with 301 status codes.',
          'Clean XML sitemap & robots.txt: List only indexable 200-status canonical URLs in sitemap.xml with accurate lastmod dates, and reference the sitemap inside robots.txt.',
          'Protect private web-app areas: Block or noindex login, account, checkout and admin routes so thin authenticated pages never dilute crawl budget.',
          'Proper 404 handling: Return a real 404 status with noindex metadata and never point 404 pages’ canonical tag to the homepage.',
        ],
      },
      {
        id: 'search-intent-and-site-structure',
        heading: '2. Map one clear commercial intent to each page',
        paragraphs: [
          'One generic homepage trying to rank for every service rarely beats focused pages built around specific buyer questions. Give each core service its own dedicated URL, pair it with real proof or case studies, and link related pages together with descriptive anchor text.',
          'For UK businesses, signal regional relevance honestly through en-GB language attributes, UK spelling, GBP pricing where appropriate, and areaServed structured data rather than spamming city names.',
        ],
      },
      {
        id: 'core-web-vitals-and-images',
        heading: '3. Core Web Vitals and asset efficiency',
        paragraphs: [
          'Google measures real-user loading speed (LCP), layout stability (CLS) and responsiveness (INP). Small implementation mistakes frequently hurt otherwise clean sites:',
        ],
        bullets: [
          'Do not hide the hero H1 at opacity: 0 on initial paint — fade-in animations on above-the-fold text can delay Largest Contentful Paint.',
          'Serve compressed modern image formats (WebP or AVIF) with explicit width and height attributes to prevent Cumulative Layout Shift.',
          'Self-host fonts with font-display: swap and avoid unnecessary third-party scripts or hotlinked images.',
        ],
      },
      {
        id: 'structured-data-and-search-console',
        heading: '4. Structured data and Google Search Console verification',
        paragraphs: [
          'Use JSON-LD structured data that accurately mirrors visible page content: Organization or ProfessionalService, Service with real Offers, BreadcrumbList, Article on guides, SoftwareApplication on published apps, and FAQPage where real Q&As appear on the page.',
          'After launch, verify your domain property in Google Search Console, submit your XML sitemap, inspect key URLs to confirm indexing, and review real query impressions every month to see which titles and pages deserve refinement.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does technical SEO take to show results in Google?',
        answer:
          'Crawl and indexing fixes are usually reflected within days to a few weeks after Search Console recrawls the site. Competitive ranking growth typically builds over months as Google evaluates relevance, content depth and authority.',
      },
      {
        question: 'Can anyone guarantee a #1 ranking on Google?',
        answer:
          'No ethical developer or SEO provider can guarantee specific rankings. What can be guaranteed is clean technical delivery, clear search-intent architecture and measurable foundations you can refine using real Search Console data.',
      },
      {
        question: 'Why does a web application need different SEO from a brochure site?',
        answer:
          'A web app has two distinct zones: public landing, pricing and guide pages that should rank in Google, and private account or admin dashboards that must be kept out of search results.',
      },
    ],
    relatedServiceSlugs: ['tailored-seo', 'bespoke-websites', 'web-app-development'],
    relatedProjectSlugs: ['mental-wellness', 'northbridge-accountancy'],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
