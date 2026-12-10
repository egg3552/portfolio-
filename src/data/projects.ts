export interface Project {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  contextLabel: string;
  category: 'app' | 'website';
  summary: string;
  tags: string[];
  live: string;
  liveLabel?: string;
  isSingleMedia?: boolean;
  quickstart?: string[];
  desktopImage: string;
  desktopWidth: number;
  desktopHeight: number;
  desktopCaption?: string;
  mobileImage: string;
  mobileWidth: number;
  mobileHeight: number;
  mobileCaption?: string;
  context: string;
  role: string;
  problem: string;
  functionality: string[];
  decisions: string[];
  outcome: string;
  serviceSlug: 'bespoke-websites' | 'web-app-development' | 'ios-app-development';
  serviceLabel: string;
  updatedAt: string;
}

export const projects: Project[] = [
  {
    slug: 'meridian-fieldops',
    title: 'Meridian FieldOps',
    seoTitle: 'Meridian FieldOps Dispatch App Case Study',
    seoDescription:
      'Commercial HVAC & facilities dispatch web app demo — Admin Dispatcher queues, Field Technician mobile checklists, photo uploads and digital sign-off.',
    contextLabel: 'Interactive operations demo',
    category: 'app',
    summary:
      'A commercial HVAC and facilities dispatch web application pairing an Admin Dispatcher console (status queues, SLA KPIs, inline technician assignment, table/board views) with a mobile Field Technician workflow for check-ins, checklists, photo capture and digital client sign-off.',
    tags: ['Internal Software', 'Field Dispatch', 'Dual-Role Web App'],
    live: 'https://meridian-fieldops.vercel.app/',
    liveLabel: 'Try live interactive demo',
    desktopImage: '/projects/meridian-fieldops-desktop.webp',
    desktopWidth: 1440,
    desktopHeight: 900,
    desktopCaption: 'Admin Dispatcher console',
    mobileImage: '/projects/meridian-fieldops-mobile.webp',
    mobileWidth: 390,
    mobileHeight: 844,
    mobileCaption: 'Field Technician mobile job view',
    context:
      'An interactive portfolio demonstration modelled on a commercial HVAC and facilities dispatch team managing urgent mechanical alarms and planned preventative maintenance across multiple client sites. Seed work orders and technicians are illustrative and can be reset at any time.',
    role: 'End-to-end product architecture, dual-role UX design (desktop dispatch + mobile field workflows), interactive state management and Vercel deployment.',
    problem:
      'Commercial maintenance and field-service SMBs often coordinate urgent work orders across disconnected spreadsheets, phone calls and WhatsApp threads — leaving dispatchers blind to SLA risk and technicians without structured checklists or signed completion records.',
    functionality: [
      'Instant dual-role switcher between Admin Dispatcher console and Field Technician mobile route view',
      'Live status queues (Unassigned, Scheduled, En Route, On Site, Completed) and technician availability roster',
      'Real-time KPI strip tracking Open Jobs, Urgent counts, Unassigned dispatch needs, Completed Today and On-Time SLA rate',
      'Searchable work-order table and Kanban board views with priority filters, inline technician assignment and New Job creation',
      'Mobile Field Technician workflow with Travel → On Site → Complete progression, equipment asset IDs and interactive step checklists',
      'Field photo upload/capture, resolution notes and on-screen digital client signature sign-off synced back to the dispatcher table',
    ],
    decisions: [
      'Built both the office dispatcher console and the technician mobile route inside one unified interface so operations directors can test the complete dispatch-to-sign-off loop in seconds.',
      'Structured work orders around real commercial HVAC metadata (equipment asset codes, SLA windows, priority tiers and step-by-step checklists) rather than generic to-do lists.',
      'Added a one-click Reset data control so prospective clients can assign technicians, complete checklists and capture signatures freely without leaving broken demo state.',
    ],
    outcome:
      'A live, interactive operations demonstration deployed on Vercel showing how M.A. Studio designs and engineers bespoke dispatch portals and field-service workflows without recurring per-seat SaaS fees. It is a functional product demonstration using seed data, not a claim of commercial client metrics.',
    serviceSlug: 'web-app-development',
    serviceLabel: 'Custom web application development',
    updatedAt: '2026-12-10',
  },
  {
    slug: 'frostoji',
    title: 'Frostoji Kaomoji Keyboard',
    seoTitle: 'Frostoji iOS Kaomoji Keyboard App Case Study',
    seoDescription:
      'Explore Frostoji, Matthew Alden’s published iOS and iPadOS keyboard app for finding, creating and typing 713 Japanese text faces offline on iPhone and iPad.',
    contextLabel: 'Published iOS app',
    category: 'app',
    summary:
      'An iPhone and iPad keyboard for Japanese text faces. Find a kaomoji, make one of your own, or type a favourite straight into a conversation.',
    tags: ['iOS', 'iPadOS', 'Keyboard extension'],
    live: 'https://apps.apple.com/gb/app/frostoji-kaomoji-keyboard/id6839859173',
    desktopImage: '/projects/frostoji-ipad-library.webp',
    desktopWidth: 900,
    desktopHeight: 1200,
    desktopCaption: 'iPad library',
    mobileImage: '/projects/frostoji-iphone-keyboard.webp',
    mobileWidth: 506,
    mobileHeight: 1100,
    mobileCaption: 'iPhone keyboard',
    context:
      'Kaomoji use text characters to express a mood. Frostoji pairs a searchable library with a keyboard for writing them in compatible apps.',
    role: 'I published Frostoji for iPhone and iPad under my name, Matthew Alden.',
    problem:
      'A face made from unusual characters is hard to recreate from memory. Finding one in the middle of a conversation should take just a few taps.',
    functionality: [
      'Search 713 faces across 17 categories, including animals and greetings.',
      'Save favourites, organise collections and return to recently used faces from the keyboard.',
      'Build a face by choosing eyes, a mouth, arms and decorations.',
    ],
    decisions: [
      'Offer both tap-to-copy in the app and direct typing through the keyboard.',
      'Keep saved faces on the device so the keyboard works offline with Full Access switched off.',
    ],
    outcome:
      'Frostoji is available on the App Store. It is free to download, with a monthly Frostoji Plus subscription that unlocks the library, keyboard and face studio.',
    serviceSlug: 'ios-app-development',
    serviceLabel: 'iOS app development',
    updatedAt: '2026-12-02',
  },
  {
    slug: 'soundsgood-travel',
    title: 'SoundsGood Travel',
    seoTitle: 'SoundsGood Travel iOS App Case Study',
    seoDescription:
      'Explore SoundsGood Travel on the App Store — Matthew Alden’s iPhone and iPad app for swipe place discovery, city trip plans, budgets and group travel.',
    contextLabel: 'Published iOS app',
    category: 'app',
    summary:
      'An iPhone and iPad travel-planning app for discovering places by city, building day-by-day itineraries with budgets and checklists, and planning group trips together.',
    tags: ['iOS', 'iPadOS', 'Travel App'],
    live: 'https://apps.apple.com/gb/app/soundsgood-travel/id6829770602',
    desktopImage: '/projects/soundsgood-travel-ipad.webp',
    desktopWidth: 900,
    desktopHeight: 1200,
    desktopCaption: 'iPad discovery',
    mobileImage: '/projects/soundsgood-travel-iphone.webp',
    mobileWidth: 506,
    mobileHeight: 1100,
    mobileCaption: 'iPhone trip plan',
    context:
      'The companion iPhone and iPad app for SoundsGood, published on the Apple App Store for iOS and iPadOS 15+. Existing SoundsGood accounts and active Premium access carry directly across both the website and iOS app.',
    role: 'Co-founder and developer responsible for iOS and iPadOS implementation, cross-platform account and Premium sync, privacy controls and Apple App Store publication under Matthew Alden.',
    problem:
      'Travellers research cafés, restaurants and sights on their phones, yet trip plans quickly fragment across saved maps, spreadsheets and group chats. SoundsGood Travel brings place discovery, daily schedules, budgets and group collaboration into one native mobile flow.',
    functionality: [
      'Swipe right to save places by city, swipe left to skip, rewind the last card, or open full photos and ratings before deciding',
      'Organise saved places into day-by-day city trips with dates, notes, packing checklists and visited markers',
      'Track planned and actual trip spending alongside daily plans, with saved labels remaining available even when live place details are unavailable',
      'Create collaborative travel groups to invite friends, compare shared interests, chat in-app and share collections',
      'Explore community collections and follow other travellers',
      'Built-in reporting and blocking controls, data access tools and in-app account deletion',
    ],
    decisions: [
      'Shared one SoundsGood account and Premium entitlement across web and iOS so travellers can plan on desktop and use their itinerary on iPhone or iPad without duplicating work.',
      'Preserved saved place labels and trip checklists locally when live place details are unavailable so itineraries stay usable on the move.',
      'Shipped universal iPhone and iPad layouts alongside in-app moderation and account-deletion tools to meet Apple App Review requirements cleanly.',
    ],
    outcome:
      'SoundsGood Travel is live on the Apple App Store for iPhone and iPad. Free to download, with discovery, planning and social features unlocked through a SoundsGood account with active Premium access shared across web and iOS.',
    serviceSlug: 'ios-app-development',
    serviceLabel: 'iOS app development',
    updatedAt: '2026-12-07',
  },
  {
    slug: 'storevet',
    title: 'StoreVet',
    seoTitle: 'StoreVet: App Store & Play Audit CLI & MCP',
    seoDescription:
      'Open-source local CLI, MCP server and Agent Skill built by Matthew Alden to audit iOS, Android, React Native and Flutter apps for store rejection traps.',
    contextLabel: 'Open-source CLI · MCP · Skill',
    category: 'app',
    summary:
      'A 100% local TypeScript CLI, stdio MCP server and Agent Skill that audits Swift, Android, React Native and Flutter apps for Apple App Store and Google Play rejection traps before submission — with zero API keys.',
    tags: ['TypeScript', 'CLI & MCP Server', 'Open Source'],
    live: 'https://github.com/egg3552/StoreVet',
    liveLabel: 'View on GitHub',
    isSingleMedia: true,
    quickstart: [
      'npx storevet .',
      'npx skills add egg3552/StoreVet',
      'npx -y storevet --mcp',
    ],
    desktopImage: '/projects/storevet-cli.webp',
    desktopWidth: 960,
    desktopHeight: 590,
    mobileImage: '/projects/storevet-cli.webp',
    mobileWidth: 960,
    mobileHeight: 590,
    context:
      'An open-source (MIT) mobile preflight scanner built to catch App Store and Google Play rejection triggers directly in the repository before uploading a build.',
    role: 'Creator and maintainer responsible for scanner architecture, iOS and Android policy rules, CLI/SARIF output, stdio MCP server, Agent Skill and GitHub Actions workflow.',
    problem:
      'Mobile teams regularly lose days to avoidable store rejections — missing Info.plist usage descriptions, incomplete PrivacyInfo.xcprivacy manifests, missing Restore Purchases handlers, outdated Android targetSdk (< 35), or leaked test API keys.',
    functionality: [
      'Auto-detects Swift/Xcode, Android/Gradle (Groovy & Kotlin DSL), React Native/Expo and Flutter repositories',
      'Audits iOS usage descriptions (Apple 5.1.1(i)), PrivacyInfo.xcprivacy (ITMS-91053), export compliance, ATS, Sign in with Apple (4.8), IAP Restore Purchases (3.1.1) and account deletion (5.1.1(v))',
      'Audits Android manifest security (debuggable, cleartext traffic, exported flags), restricted permissions, targetSdk >= 35 and release R8 minification',
      'Catches shared dev artifacts including localhost URLs, test API keys and placeholder copy (Apple 2.1)',
      'Outputs coloured terminal reports, Markdown, JSON and SARIF 2.1.0 for GitHub Actions PR gates with .storevetrc.json suppressions',
      'Exposes preflight_report, scan_ios and scan_android over a local stdio MCP server plus an installable Agent Skill',
    ],
    decisions: [
      'Kept scanning 100% local with zero API keys and zero external network calls so proprietary app code never leaves the developer’s machine or CI runner.',
      'Exited with status code 1 on BLOCKERs and emitted SARIF 2.1.0 so teams can drop StoreVet straight into GitHub pull-request checks.',
      'Bundled Apple Review Guidelines and Google Play policy references alongside the deterministic scanner so coding agents can also review subjective risks.',
    ],
    outcome:
      'Published open-source under the MIT licence on GitHub for Node.js >= 20, ready to run via npx storevet ., GitHub Actions, or local MCP integration with Antigravity, Claude Code, Cursor and Codex.',
    serviceSlug: 'ios-app-development',
    serviceLabel: 'iOS app development',
    updatedAt: '2026-12-06',
  },
  {
    slug: 'fieldflow-property-care',
    title: 'FieldFlow Property Care',
    seoTitle: 'Property Care Booking Web App Case Study',
    seoDescription:
      'See how M.A. Studio designed and built a secure UK property-care booking and job-management web app with customer and admin portals and PostgreSQL.',
    contextLabel: 'Fictional product demonstration',
    category: 'app',
    summary:
      'A full-stack property-care booking and job-management application featuring secure authentication, customer and administrator portals, role-based permissions, PostgreSQL persistence, appointment tracking and a complete job-status workflow.',
    tags: ['Full Web App', 'Portfolio Demo', 'Job Management'],
    live: 'https://fieldflow-property-care-c1beac7768c8.herokuapp.com/',
    desktopImage: '/projects/fieldflow-desktop.webp',
    desktopWidth: 1425,
    desktopHeight: 891,
    mobileImage: '/projects/fieldflow-mobile.webp',
    mobileWidth: 375,
    mobileHeight: 812,
    context:
      'A self-directed portfolio demonstration for a fictional local property-care company. The product is clearly labelled as a demonstration and does not represent a real business, customer base or review history.',
    role:
      'End-to-end product planning, interface design, application architecture, full-stack development, database design, testing and production deployment.',
    problem:
      'Property-maintenance requests often become fragmented across phone calls and email. The concept needed one clear workflow for submitting a job, confirming an appointment and following progress through completion.',
    functionality: [
      'Secure customer authentication and protected account access',
      'Separate customer and administrator portals',
      'Role-based permissions enforced around protected actions',
      'Job requests, appointment tracking and customer-visible updates',
      'A complete status workflow from request to completion',
      'PostgreSQL persistence for users, appointments and job records',
    ],
    decisions: [
      'Kept public marketing, customer tasks and administrator work clearly separated.',
      'Modelled job status as an explicit workflow so progress stays consistent and auditable.',
      'Placed permission checks at the server boundary instead of relying on hidden interface controls.',
      'Used prominent demo notices and fictional contact details to prevent portfolio content being mistaken for a real service.',
    ],
    outcome:
      'A deployed, working demonstration covering the full journey from public request through customer tracking and administrator management. The outcome is product evidence, not a claim of commercial performance.',
    serviceSlug: 'web-app-development',
    serviceLabel: 'Custom web application development',
    updatedAt: '2026-12-02',
  },
  {
    slug: 'soundsgood',
    title: 'SoundsGood',
    seoTitle: 'SoundsGood Travel SaaS Web App Case Study',
    seoDescription:
      'Full-stack case study of SoundsGood, a live UK travel-planning SaaS product co-founded and engineered by Matthew Alden with subscriptions and Google Places.',
    contextLabel: 'Live SaaS product',
    category: 'app',
    summary:
      'A travel-planning SaaS product I co-founded and built from scratch, spanning product strategy, UX, full-stack development, deployment and ongoing iteration.',
    tags: ['Full Web App', 'Co-Founder', 'SaaS Product'],
    live: 'https://www.soundsgoodofficial.co.uk/',
    desktopImage: '/projects/soundsgood-desktop.webp',
    desktopWidth: 1440,
    desktopHeight: 900,
    mobileImage: '/projects/soundsgood-mobile.webp',
    mobileWidth: 390,
    mobileHeight: 844,
    context:
      'A live consumer travel-planning product designed to help people discover places, organise favourites by city and plan their own days.',
    role:
      'Co-founder responsible across product direction, user experience, full-stack engineering, deployment and continued product development.',
    problem:
      'Trip planning is spread across discovery tools, saved lists, maps and notes. SoundsGood connects place discovery, city collections and manual day planning in one experience.',
    functionality: [
      'Interactive public preview of swipe-based place discovery',
      'Swipe-based discovery with destination and budget filters',
      'City-organised favourites with notes and visited markers',
      'Manual day planning, collaborative trips and social features',
      'Google Places data integrated into destination discovery',
      'Monthly and annual subscriptions with secure checkout',
    ],
    decisions: [
      'Offered an interactive sample so visitors can explore the discovery experience before subscribing.',
      'Kept place discovery, city collections and manual day planning connected while giving each task a clear focus.',
      'Designed responsive flows around the mobile context in which people commonly plan and use trips.',
      'Made subscription requirements visible before visitors start the planning journey.',
    ],
    outcome:
      'A live subscription product with an interactive public preview, place discovery and personal trip collections. It remains under active iteration; no unverified user, revenue or conversion figures are claimed here.',
    serviceSlug: 'web-app-development',
    serviceLabel: 'Custom web application development',
    updatedAt: '2026-12-02',
  },
  {
    slug: 'mental-wellness',
    title: 'Mental Wellness',
    seoTitle: 'Accessible UK Mental Health Site Case Study',
    seoDescription:
      'Accessibility-led case study of a fast, dependency-free UK mental-health support guide designed around urgent signposting, keyboard access and clear hierarchy.',
    contextLabel: 'Independent support guide',
    category: 'website',
    summary:
      'A dependency-free UK mental-health support guide designed around urgent routes, accessible navigation and clear next steps.',
    tags: ['Accessibility', 'Content Strategy', 'Frontend'],
    live: 'https://egg3552.github.io/mentalhealth-project/',
    desktopImage: '/projects/mental-health-desktop.webp',
    desktopWidth: 1425,
    desktopHeight: 891,
    mobileImage: '/projects/mental-health-mobile.webp',
    mobileWidth: 375,
    mobileHeight: 812,
    context:
      'An independent information project that signposts established UK support services. It does not provide counselling, diagnosis or medical advice.',
    role:
      'Information architecture, content hierarchy, accessible interaction design, frontend implementation, testing and GitHub Pages deployment.',
    problem:
      'People looking for mental-health support may be distressed, uncertain or short on time. The interface needed to prioritise immediate danger, urgent clinical help and listening services without forcing visitors through dense content.',
    functionality: [
      'Persistent emergency guidance and direct call actions',
      'Routes for immediate danger, urgent help, listening and ongoing support',
      'UK-wide signposting with nation-specific guidance where required',
      'Keyboard-accessible navigation and visible focus treatment',
      'Responsive, dependency-free static delivery',
    ],
    decisions: [
      'Put safety-critical actions before explanatory content.',
      'Used plain-language choices instead of diagnostic categories.',
      'Kept navigation usable without JavaScript and respected reduced-motion preferences.',
      'Linked visitors to established services rather than presenting the site as a care provider.',
    ],
    outcome:
      'A live support guide that makes high-priority routes easy to find across mobile and desktop. It is a portfolio information project, not a healthcare service.',
    serviceSlug: 'bespoke-websites',
    serviceLabel: 'Bespoke website design and development',
    updatedAt: '2026-12-02',
  },
  {
    slug: 'northbridge-accountancy',
    title: 'Northbridge Accountancy',
    seoTitle: 'Accountancy Website Design Case Study UK',
    seoDescription:
      'Bespoke UK accountancy website concept demonstrating structured service positioning, transparent pricing, trust signals and responsive enquiry journeys.',
    contextLabel: 'Fictional business concept',
    category: 'website',
    summary:
      'A professional-services website concept exploring trust, service clarity, pricing and conversion for a modern accountancy practice.',
    tags: ['Business Website', 'UI Design', 'Frontend'],
    live: 'https://egg3552.github.io/accountancy-portfolio-piece/',
    desktopImage: '/projects/accountancy-desktop.webp',
    desktopWidth: 1425,
    desktopHeight: 891,
    mobileImage: '/projects/accountancy-mobile.webp',
    mobileWidth: 375,
    mobileHeight: 812,
    context:
      'A fictional portfolio concept created to demonstrate positioning and frontend delivery for an accountancy firm. Its firms, figures, accreditations and case studies are illustrative.',
    role:
      'Brand direction, information architecture, responsive interface design and frontend development.',
    problem:
      'Accountancy websites must communicate rigour without becoming cold or difficult to scan. The concept needed to explain services, working process and pricing while maintaining a credible professional tone.',
    functionality: [
      'Structured service and expertise sections',
      'Process, pricing, case-study and FAQ content',
      'Responsive enquiry calls to action',
      'Editorial layouts for financial insight content',
      'Mobile navigation and accessible section structure',
    ],
    decisions: [
      'Used restrained colour and strong typographic hierarchy to convey precision.',
      'Grouped commercial information around likely client questions.',
      'Kept the build static and fast for a brochure-site use case.',
    ],
    outcome:
      'A deployed portfolio concept demonstrating a complete professional-services journey. It does not represent a real firm or verified commercial results.',
    serviceSlug: 'bespoke-websites',
    serviceLabel: 'Bespoke website design and development',
    updatedAt: '2026-12-02',
  },
  {
    slug: 'ashworth-hale-solicitors',
    title: 'Ashworth & Hale Solicitors',
    seoTitle: 'Solicitor Website Design Case Study UK',
    seoDescription:
      'Bespoke UK solicitor website design concept combining plain-language practice areas, fixed-fee explanations and responsive client enquiry journeys.',
    contextLabel: 'Fictional business concept',
    category: 'website',
    summary:
      'A boutique legal-services website concept with partner-led practice areas, fixed-fee information and plain-language guidance.',
    tags: ['Professional Services', 'Web Design', 'Frontend'],
    live: 'https://egg3552.github.io/solicitor-portfolio-piece/',
    desktopImage: '/projects/solicitor-desktop.webp',
    desktopWidth: 1425,
    desktopHeight: 891,
    mobileImage: '/projects/solicitor-mobile.webp',
    mobileWidth: 375,
    mobileHeight: 812,
    context:
      'A fictional portfolio piece built to demonstrate design and frontend engineering for a boutique legal practice. The firm, people, accreditations, reviews and results shown are illustrative.',
    role:
      'Positioning, content structure, interface design, responsive frontend implementation and deployment.',
    problem:
      'Legal-service visitors need reassurance, relevance and fee clarity quickly. The concept balances a premium editorial presentation with direct access to practice areas and enquiry routes.',
    functionality: [
      'Practice-area navigation and detailed service summaries',
      'Partner profiles and approach content',
      'Fixed-fee explanations and common questions',
      'Responsive enquiry pathways',
      'Clear fictional-portfolio disclosure',
    ],
    decisions: [
      'Used editorial typography and restrained motion to support an established, considered tone.',
      'Placed service and fee information before long-form firm content.',
      'Made the portfolio status visible so illustrative trust signals cannot be mistaken for real claims.',
    ],
    outcome:
      'A live professional-services concept demonstrating content depth and responsive presentation. It makes no claim to represent a regulated firm or real client outcomes.',
    serviceSlug: 'bespoke-websites',
    serviceLabel: 'Bespoke website design and development',
    updatedAt: '2026-12-02',
  },
  {
    slug: 'luna-stone-cafe',
    title: 'Luna & Stone Café',
    seoTitle: 'Café & Hospitality Website Case Study UK',
    seoDescription:
      'Independent UK café website design concept combining menus, opening hours, local visit information and warm hospitality storytelling on desktop and mobile.',
    contextLabel: 'Fictional hospitality concept',
    category: 'website',
    summary:
      'A warm hospitality website concept presenting menus, atmosphere, opening hours and a future click-and-collect journey.',
    tags: ['Hospitality', 'Web Design', 'Frontend'],
    live: 'https://egg3552.github.io/cafe-portfolio-piece/',
    desktopImage: '/projects/cafe-desktop.webp',
    desktopWidth: 1425,
    desktopHeight: 891,
    mobileImage: '/projects/cafe-mobile.webp',
    mobileWidth: 375,
    mobileHeight: 812,
    context:
      'A fictional café concept created to demonstrate visual direction and frontend delivery for an independent hospitality brand.',
    role:
      'Brand concept, interface design, responsive frontend development and deployment.',
    problem:
      'A café website has to communicate atmosphere while answering practical questions quickly: what is served, where the venue is and when it is open.',
    functionality: [
      'Menu highlights and seasonal feature content',
      'Visit information and opening hours',
      'Responsive image-led gallery',
      'Future click-and-collect and launch-waitlist interface concepts',
      'Mobile navigation and direct location actions',
    ],
    decisions: [
      'Balanced warm imagery with high-contrast practical information.',
      'Kept menu, location and hours close to the principal journey.',
      'Labelled ordering as forthcoming rather than presenting a non-working transaction flow as live.',
    ],
    outcome:
      'A deployed hospitality concept showing how brand character and practical conversion paths can coexist. It is not a real café or operating ordering service.',
    serviceSlug: 'bespoke-websites',
    serviceLabel: 'Bespoke website design and development',
    updatedAt: '2026-12-02',
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
