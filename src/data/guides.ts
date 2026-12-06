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
  directAnswer: string;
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
    directAnswer:
      'In the UK, a focused starter custom web application (customer portal, booking tracker or internal dashboard) typically starts from £2,500 with a founder-led studio like M.A. Studio, expanded multi-role SaaS products with Stripe billing start from £5,000, and complex platforms start from £10,000+, compared with £15,000–£60,000+ at larger UK agencies. Ongoing optional hosting starts from £39/month with full custom-code ownership transferred after final payment.',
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
    directAnswer:
      'Building a custom iOS or Android app in the UK depends on screen scope, backend API requirements and whether you launch on one platform first or both. Focused single-platform builds with a UK studio typically sit in the £4,000–£6,000+ range (or £8,000–£12,000+ for a shared web and mobile suite), plus direct store fees of £79/year for the Apple Developer Program and $25 one-off for Google Play Console.',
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
    directAnswer:
      'Choose a custom web app first if customers discover you via Google Search, use the product occasionally (bookings, portals, B2B dashboards) and need instant browser access across desktop and mobile without App Store friction. Choose a native iOS or Android app first when users return daily, rely on offline field access or require phone-native capabilities such as system keyboard extensions.',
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
    directAnswer:
      'DIY builders like Wix and Squarespace suit quick weekend tests or frequent self-edited landing pages, while Shopify excels for large retail catalogues. For UK service businesses focused on Google rankings, Core Web Vitals speed and zero platform lock-in, a bespoke custom-coded website (such as M.A. Studio’s £500 fixed 5-page package) gives full code ownership, faster mobile performance and cleaner technical SEO.',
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
    directAnswer:
      'A solid UK technical SEO setup rests on four pillars: clean crawlability (consistent HTTPS canonicals, XML sitemap with lastmod, robots.txt and noindex on 404/private dashboard routes), one clear commercial search intent per page with en-GB signals, fast Core Web Vitals (immediate H1 LCP, local WebP assets, zero layout shift) and valid JSON-LD structured data verified in Google Search Console.',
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
  {
    slug: 'freelance-app-developer-vs-uk-agency',
    title: 'Freelance app developer vs UK agency: an honest comparison',
    metaTitle: 'Freelance App Developer vs UK Agency Guide',
    metaDescription:
      'Compare hiring a UK freelance app studio vs a traditional agency across price, communication speed, code ownership and risk for SMEs and startups.',
    eyebrow: 'Hiring guide',
    summary:
      'When a larger UK digital agency justifies its overhead — and when working directly with a founder-led full-stack studio ships faster at a fraction of the cost.',
    directAnswer:
      'For UK SMEs and early-stage founders, a founder-led studio delivers direct engineer communication, faster iterations and significantly lower v1 budgets (£2,500–£10,000+ vs £15,000–£60,000+ at larger agencies) with full source-code ownership. A larger agency makes more sense when enterprise procurement, 24/7 SLAs or 6+ parallel specialists are required.',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    readingTime: '5 min read',
    sections: [
      {
        id: 'agency-vs-studio-comparison',
        heading: 'Side-by-side comparison for UK founders and SMEs',
        paragraphs: [
          'Choosing between a freelance developer or boutique studio and a multi-department UK agency is rarely about who writes better code. It is about communication distance, overhead structure, and how big your first release genuinely needs to be.',
        ],
        table: {
          caption: 'Founder-led UK studio vs traditional UK digital agency',
          headers: ['Factor', 'Founder-led UK studio (e.g. M.A. Studio)', 'Traditional UK digital agency'],
          rows: [
            [
              'Typical v1 budget',
              'Web apps from £2,500–£10,000+; £500 bespoke websites.',
              'Often £15,000–£60,000+ due to multi-role overheads.',
            ],
            [
              'Who you speak with',
              'Directly with the engineer designing and building the product.',
              'Sales director first, then account manager relaying to developers.',
            ],
            [
              'Decision speed',
              'Same-day clarifications; typical email replies within one business hour.',
              'Weekly status calls and formal change-request cycles.',
            ],
            [
              'Best fit',
              'SME portals, booking systems, startup MVPs, focused mobile apps.',
              'Enterprise procurement needing 6+ specialists in parallel.',
            ],
          ],
        },
      },
      {
        id: 'when-an-agency-makes-sense',
        heading: 'When a larger agency is the better choice',
        paragraphs: [
          'If you need ISO-certified enterprise procurement, a 24/7 SLA operations desk, or six engineers shipping separate iOS, Android, data-science and DevOps workstreams simultaneously under a strict corporate deadline, a larger UK agency is worth its price.',
        ],
      },
      {
        id: 'when-founder-led-wins',
        heading: 'When a founder-led UK studio delivers more value',
        paragraphs: [
          'For most independent UK businesses and seed-stage founders, every extra layer between you and the person writing the code adds cost and slows down feedback. Working directly with a full-stack developer means requirements do not get distorted through handovers, and your budget goes straight into working software.',
          'To keep solo-studio risk low, look for three non-negotiables: a clear written scope before work begins, staged milestone payments tied to a working demonstration, and complete source-code ownership transferred to you after final payment.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What happens if I want to hire an in-house developer later?',
        answer:
          'Because M.A. Studio transfers full ownership of clean, standard TypeScript/React/Next.js or Django/PostgreSQL source code after final payment, another developer can take over cleanly without vendor lock-in.',
      },
      {
        question: 'Are freelance UK studio quotes fixed or billed hourly?',
        answer:
          'At M.A. Studio, every project is quoted against a written scope with clear milestone payments (50/50 for websites; 50/25/25 for web applications) rather than unpredictable open-ended day rates.',
      },
      {
        question: 'Can a single studio handle both design and backend engineering?',
        answer:
          'Yes — M.A. Studio designs the responsive user interface and builds the authentication, database, permissions and deployment together so both halves fit cleanly.',
      },
    ],
    relatedServiceSlugs: ['web-app-development', 'ios-app-development', 'bespoke-websites'],
    relatedProjectSlugs: ['soundsgood', 'fieldflow-property-care'],
  },
  {
    slug: 'how-long-does-it-take-to-build-an-app-uk',
    title: 'How long does it take to build a web or mobile app in the UK?',
    metaTitle: 'How Long Does It Take to Build an App UK?',
    metaDescription:
      'Realistic UK timelines for bespoke websites, custom web apps and iOS/Android launches — including discovery, testing, App Store and Play review.',
    eyebrow: 'Timeline planning',
    summary:
      'Realistic week-by-week delivery windows for bespoke business websites, custom web apps and iOS/Android releases — plus the bottlenecks that most often delay launches.',
    directAnswer:
      'Once a written scope is agreed, a bespoke 5-page UK business website takes 48 hours to 2 weeks, a starter custom web application takes 3–5 weeks, an expanded SaaS web app takes 5–9 weeks, and a custom iOS or Android app takes 4–10 weeks including TestFlight or Google Play testing and store review.',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    readingTime: '5 min read',
    sections: [
      {
        id: 'realistic-uk-timelines',
        heading: 'Realistic UK build timelines by project type',
        paragraphs: [
          'Timelines depend far more on clarity of scope and decision speed than on coding speed alone. Here are realistic end-to-end windows once the written brief and core content are agreed:',
        ],
        table: {
          caption: 'Typical UK website, web app and mobile app timelines',
          headers: ['Project type', 'Typical window', 'Key stages included'],
          rows: [
            [
              'Bespoke business website (up to 5 pages)',
              '48 hours – 2 weeks',
              'Content mapping, responsive design, build, technical SEO and launch checks (48h option once brief & assets are complete).',
            ],
            [
              'Starter business web app (£2,500+)',
              '3 – 5 weeks',
              'Written scope, database & auth setup, one dashboard & core workflow, testing and production deployment.',
            ],
            [
              'Expanded SaaS / multi-role web app (£5,000+)',
              '5 – 9 weeks',
              'Multiple roles, Stripe billing, email automation, external API integrations and staging sign-off.',
            ],
            [
              'Custom iOS or Android app',
              '4 – 10 weeks',
              'Screen journeys, backend API integration, TestFlight / Play Console testing and store review cycles.',
            ],
          ],
        },
      },
      {
        id: 'hidden-timeline-delays',
        heading: 'Four things that quietly add weeks to a launch',
        paragraphs: [
          'Even a fast engineering build stalls if external dependencies are left until the final week:',
        ],
        bullets: [
          'Apple Developer D-U-N-S verification: UK Limited companies need a D-U-N-S number before enrolling in the Apple Developer Program, which can take 1–2 weeks.',
          'Google Play closed testing: New personal Play Console accounts require 12 testers opted in for 14 continuous days before production approval.',
          'Waiting on third-party API keys, domain registrar access or Stripe identity checks.',
          'Changing core user roles mid-build instead of locking version one and placing nice-to-have ideas into version two.',
        ],
      },
      {
        id: 'how-to-launch-faster',
        heading: 'How to hit your target launch date reliably',
        paragraphs: [
          'Start developer-account enrolment and domain setup during week one rather than launch week, prepare sample data early so you can test the working build realistically, and use our free App Store & Google Play Launch Checklist to track external lead times alongside engineering milestones.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a bespoke UK business website really launch in 48 hours?',
        answer:
          'Yes, for an agreed brochure-site scope of up to five pages once the brief, copy, assets and kickoff approval are complete. Larger custom web apps and mobile apps follow multi-week milestone schedules.',
      },
      {
        question: 'When should I register my Apple Developer and Google Play accounts?',
        answer:
          'At the very start of the project — ideally the same week you approve the scope — so identity verification and testing tracks never hold back your launch date.',
      },
      {
        question: 'Will I see progress before the final launch week?',
        answer:
          'Yes. Web applications include a working demonstration milestone before the second payment stage, and mobile apps include TestFlight or Play Console beta builds on your own phone.',
      },
    ],
    relatedServiceSlugs: ['web-app-development', 'ios-app-development', 'android-app-development'],
    relatedProjectSlugs: ['fieldflow-property-care', 'frostoji'],
  },
  {
    slug: 'how-to-scope-an-mvp-without-wasting-budget',
    title: 'How to scope an MVP without wasting budget',
    metaTitle: 'How to Scope a Startup MVP in the UK',
    metaDescription:
      'A practical UK founder guide to scoping a web or mobile MVP without blowing your budget — choosing one core loop, cutting bloat and owning the code.',
    eyebrow: 'Startup MVP strategy',
    summary:
      'A practical framework for UK founders turning a product idea into a focused, buildable version one that validates demand without burning cash on premature features.',
    directAnswer:
      'To scope a UK startup MVP without overspending, lock version one to a single core user loop (one primary job, essential authentication, server-side permissions and core billing), defer secondary dashboards and automations to version two, and capture everything in a one-page brief tied to fixed milestone payments.',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    readingTime: '5 min read',
    sections: [
      {
        id: 'define-one-core-loop',
        heading: '1. Define the single core job version one must prove',
        paragraphs: [
          'The most expensive mistake early founders make is treating version one like a finished three-year roadmap. Every extra user role, settings tab and notification preference adds design, database, testing and maintenance cost before you know whether customers will pay.',
          'Write one sentence describing the core loop: who arrives, what single job they complete, and what value they walk away with. For SoundsGood, that loop was discovering places, saving city favourites and organising a trip day. Everything else came after proving that core journey.',
        ],
      },
      {
        id: 'must-have-vs-v2',
        heading: '2. Separate version-one essentials from version-two wishes',
        paragraphs: [
          'Use a strict cut line before asking for quotes:',
        ],
        bullets: [
          'Keep in v1: Core user journey, clean authentication, server-side permission checks, reliable database schema, clear pricing/checkout if monetising, and mobile responsiveness.',
          'Defer to v2: Complex in-app chat, custom analytics builders, multi-language localisation, dark-mode toggles, and native mobile apps if a responsive web app proves the demand first.',
          'Keep manual behind the scenes at first: If an admin task happens twice a week during beta, handle it cleanly in a simple admin table before spending £2,000 automating it.',
        ],
      },
      {
        id: 'write-a-one-page-brief',
        heading: '3. Write a one-page brief any developer can quote honestly',
        paragraphs: [
          'A sharp one-page brief beats a vague 30-page deck. List your target platforms (web, iOS, Android), your named user roles (e.g. customer + admin), 5–8 concrete user stories, any external tools it must connect to, your working GBP budget range and ideal launch window.',
          'You can generate a clean structured starting brief in two minutes using M.A. Studio’s free UK App & Web App Cost Calculator.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the minimum realistic budget for a custom web MVP in the UK?',
        answer:
          'At M.A. Studio, focused starter web applications with secure authentication, up to two user roles, one dashboard and one principal workflow begin at £2,500, with expanded SaaS MVPs (payments, integrations, multiple roles) starting at £5,000.',
      },
      {
        question: 'Should I use no-code or custom code for my MVP?',
        answer:
          'No-code tools can work for a quick internal prototype, but custom code pays off quickly if you need tailored UX, clean relational data, strong SEO on public pages, and full IP ownership without platform lock-in.',
      },
      {
        question: 'Can you help narrow down my feature list before quoting?',
        answer:
          'Yes. Every M.A. Studio build starts by defining the exact version-one boundary in writing so you know what is included, what is deferred, and what each milestone costs.',
      },
    ],
    relatedServiceSlugs: ['web-app-development', 'ios-app-development'],
    relatedProjectSlugs: ['soundsgood', 'fieldflow-property-care', 'frostoji'],
  },
  {
    slug: 'building-an-offline-ios-keyboard-extension',
    title: 'Building an offline iOS keyboard extension without Full Access',
    metaTitle: 'Offline iOS Keyboard Without Full Access',
    metaDescription:
      'Technical case notes from Frostoji on shipping an offline iOS and iPadOS keyboard extension without Full Access — privacy, App Groups and UX trade-offs.',
    eyebrow: 'iOS engineering deep-dive',
    summary:
      'Practical engineering and UX decisions behind Frostoji Kaomoji Keyboard — why switching Full Access off builds user trust and how to keep search, favourites and custom faces fast offline.',
    directAnswer:
      'Shipping an iOS keyboard extension with Allow Full Access switched off avoids iOS’s intimidating network-transmission privacy warning and speeds up App Review. By bundling the static dataset locally, persisting favourites on-device and offering tap-to-copy alongside direct keyboard typing, apps like Frostoji stay fast and private completely offline.',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    readingTime: '6 min read',
    sections: [
      {
        id: 'why-avoid-full-access',
        heading: 'Why avoiding "Allow Full Access" matters on iOS',
        paragraphs: [
          'When an iOS third-party keyboard requests Open Access ("Allow Full Access"), iOS displays a stark system warning telling the user that the developer could transmit everything they type — including passwords and sensitive messages — over the network.',
          'For a utility like Frostoji Kaomoji Keyboard, users just want to search 713 Japanese text faces, tap favourites and type them straight into Messages or WhatsApp. Requiring network access creates unnecessary privacy friction and hurts onboarding conversion.',
        ],
      },
      {
        id: 'architecture-for-offline-speed',
        heading: 'Designing a keyboard extension that stays fast and private',
        paragraphs: [
          'iOS keyboard extensions run in a tight memory sandbox compared to a full app. Keeping the keyboard responsive on both iPhone and iPad requires deliberate architectural choices:',
        ],
        bullets: [
          'Bundle the static library locally: Shipping the categorised face dataset inside the app bundle makes browsing and searching instant with zero network latency or API failure modes.',
          'Use on-device persistence for user state: Keeping favourites, custom-built faces and recently used items stored locally means the keyboard still works cleanly on aeroplanes, on the Tube, or with Full Access disabled.',
          'Pair direct typing with tap-to-copy: Some users prefer not to install a system keyboard at all; offering instant tap-to-copy inside the main app ensures the product is immediately useful on first launch.',
          'Respect iOS memory ceilings: Avoid heavy image caches or bloated dependencies inside the keyboard extension target so iOS never terminates the keyboard mid-conversation.',
        ],
      },
      {
        id: 'lessons-for-uk-app-founders',
        heading: 'What this teaches founders planning an iOS app',
        paragraphs: [
          'Privacy-by-default is both an engineering advantage and a product advantage. Cutting unnecessary permissions speeds up Apple App Review, simplifies App Privacy nutrition labels, removes backend hosting costs for offline tasks and earns immediate user trust.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does an iOS keyboard extension require a backend server?',
        answer:
          'Not when the dataset and user collections live on-device. Keeping core utility features local eliminates server latency and lets the keyboard work completely offline.',
      },
      {
        question: 'Can I inspect Frostoji live on the App Store?',
        answer:
          'Yes — Frostoji Kaomoji Keyboard is published on the UK App Store for iPhone and iPad, with a full breakdown available on the Frostoji case study page.',
      },
      {
        question: 'Does M.A. Studio build custom iOS apps and extensions for clients?',
        answer:
          'Yes. M.A. Studio designs, builds and supports iOS apps from initial screen mapping and TestFlight beta builds through App Store review and submission.',
      },
    ],
    relatedServiceSlugs: ['ios-app-development', 'android-app-development'],
    relatedProjectSlugs: ['frostoji'],
  },
  {
    slug: 'how-to-choose-a-bespoke-website-uk',
    title: 'Bespoke website design UK: what you get for £500 vs £5,000',
    metaTitle: 'Bespoke Website Design UK: £500 vs £5,000',
    metaDescription:
      'Comparing UK bespoke website quotes? See what separates a fast £500 custom business website from a £5,000 agency build — speed, SEO and code ownership.',
    eyebrow: 'Bespoke websites UK',
    summary:
      'A straight-talking UK buyer guide to bespoke business websites: what to expect at £500 vs £5,000, the warning signs of disguised template builds, and how to pick the right scope.',
    directAnswer:
      'A genuine £500 bespoke UK business website (such as M.A. Studio’s 5-page introductory package) delivers custom-coded responsive pages, fast static HTML with WebP images, tailored technical SEO and 100% code ownership — whereas £3,000–£5,000+ agency quotes typically fund larger 10–20 page scopes, workshops or agency overheads.',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    readingTime: '5 min read',
    sections: [
      {
        id: 'what-bespoke-website-actually-means',
        heading: 'What "bespoke website" should actually mean in the UK',
        paragraphs: [
          'Many agencies advertise "bespoke website design" while installing a £59 WordPress theme, swapping the logo and charging £3,500. A genuinely bespoke business website is designed and coded around your services, your proof and your customers’ enquiry path — without unused page-builder scripts dragging down mobile speed.',
        ],
        table: {
          caption: 'Comparing £500 founder-led bespoke websites vs £5,000 UK agency websites',
          headers: ['Criteria', '£500 M.A. Studio bespoke website', '£3,000–£5,000+ UK agency website'],
          rows: [
            [
              'Typical page scope',
              'Up to 5 agreed public pages tailored to your commercial offer.',
              '8–20+ pages, often bundled with multi-week workshops and copywriting retainers.',
            ],
            [
              'Speed & technical SEO',
              'Lean static HTML, local WebP images, en-GB schema, sitemap & 100/100 SEO hygiene.',
              'Varies widely — many agency builds still ship heavy WordPress page builders.',
            ],
            [
              'Code ownership',
              '100% custom code transfers after final payment; hosting optional (£19/mo).',
              'Often tied to proprietary agency hosting or ongoing £100–£300/mo care plans.',
            ],
            [
              'Best fit',
              'Independent UK businesses, accountants, solicitors, cafés, trades and new founders.',
              'Multi-department brands needing full rebranding, video shoots and CMS workflows.',
            ],
          ],
        },
      },
      {
        id: 'five-checks-before-hiring',
        heading: 'Five questions to ask before hiring a bespoke website developer',
        paragraphs: [
          'If you are asking who can build a bespoke website for your business safely, ask five direct questions before paying a deposit:',
        ],
        bullets: [
          'Will I own the domain and complete source code after final payment, with no lock-in?',
          'Can I inspect live websites you have built — and check their mobile Lighthouse SEO and speed scores?',
          'Is tailored on-page and technical SEO (titles, canonicals, XML sitemap, JSON-LD) included in the build price?',
          'Are hosting and maintenance optional, and how much do they cost per month?',
          'What exact pages, revision boundaries and post-launch bug-fix window are written into the scope?',
        ],
      },
      {
        id: 'when-you-need-more-than-brochure',
        heading: 'When a bespoke website is enough — and when you need a web app',
        paragraphs: [
          'If your site’s main job is explaining your services, building trust, ranking in UK Google searches and capturing qualified enquiries, a fast 5-page bespoke business website (£500 fixed) is the cleanest investment.',
          'Once you need customer logins, booking portals, staff dashboards, Stripe subscriptions or relational databases, step up to a custom web application (from £2,500) built on the same clean, owned stack.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Who can build a fast bespoke website for my UK business on a sensible budget?',
        answer:
          'M.A. Studio builds bespoke, custom-coded UK business websites directly with founder Matthew Alden for a £500 fixed introductory price covering up to five public pages, tailored technical SEO and full code ownership.',
      },
      {
        question: 'How fast can a bespoke business website launch?',
        answer:
          'Most brochure-site scopes launch within 1–2 weeks — with a 48-hour launch option available once the written brief, copy, assets and kickoff approval are complete.',
      },
      {
        question: 'Can I see examples of bespoke business websites before deciding?',
        answer:
          'Yes — inspect M.A. Studio’s live website concepts for UK accountants (Northbridge Accountancy), solicitors (Ashworth & Hale) and hospitality venues (Luna & Stone Café) on the Work page.',
      },
    ],
    relatedServiceSlugs: ['bespoke-websites', 'tailored-seo', 'web-app-development'],
    relatedProjectSlugs: ['northbridge-accountancy', 'ashworth-hale-solicitors', 'luna-stone-cafe'],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
