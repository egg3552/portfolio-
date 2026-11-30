export interface Project {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  contextLabel: string;
  summary: string;
  tags: string[];
  live: string;
  desktopImage: string;
  mobileImage: string;
  context: string;
  role: string;
  problem: string;
  functionality: string[];
  decisions: string[];
  outcome: string;
  serviceSlug: 'bespoke-websites' | 'web-app-development' | 'ios-app-development';
  serviceLabel: string;
}

export const projects: Project[] = [
  {
    slug: 'frostoji',
    title: 'Frostoji Kaomoji Keyboard',
    seoTitle: 'Frostoji Kaomoji Keyboard for iPhone and iPad',
    seoDescription: 'Explore Frostoji, Matthew Alden’s iOS keyboard for finding, creating and typing Japanese text faces. See the app on iPhone and iPad and visit the App Store.',
    contextLabel: 'Published iOS app',
    summary: 'An iPhone and iPad keyboard for Japanese text faces. Find a kaomoji, make one of your own, or type a favourite straight into a conversation.',
    tags: ['iOS', 'iPadOS', 'Keyboard extension'],
    live: 'https://apps.apple.com/gb/app/frostoji-kaomoji-keyboard/id6839859173',
    desktopImage: '/projects/frostoji-ipad-library.jpg',
    mobileImage: '/projects/frostoji-iphone-keyboard.jpg',
    context: 'Kaomoji use text characters to express a mood. Frostoji pairs a searchable library with a keyboard for writing them in compatible apps.',
    role: 'I published Frostoji for iPhone and iPad under my name, Matthew Alden.',
    problem: 'A face made from unusual characters is hard to recreate from memory. Finding one in the middle of a conversation should take just a few taps.',
    functionality: [
      'Search 713 faces across 17 categories, including animals and greetings.',
      'Save favourites, organise collections and return to recently used faces from the keyboard.',
      'Build a face by choosing eyes, a mouth, arms and decorations.',
    ],
    decisions: [
      'Offer both tap-to-copy in the app and direct typing through the keyboard.',
      'Keep saved faces on the device so the keyboard works offline with Full Access switched off.',
    ],
    outcome: 'Frostoji is available on the App Store. It is free to download, with a monthly Frostoji Plus subscription that unlocks the library, keyboard and face studio.',
    serviceSlug: 'ios-app-development',
    serviceLabel: 'iOS app development',
  },
  {
    slug: 'fieldflow-property-care',
    title: 'FieldFlow Property Care',
    seoTitle: 'Property Care Web App Case Study',
    seoDescription:
      'See how M.A. Studio designed and built a secure property-care booking and job-management web app with customer and administrator portals.',
    contextLabel: 'Fictional product demonstration',
    summary:
      'A full-stack property-care booking and job-management application featuring secure authentication, customer and administrator portals, role-based permissions, PostgreSQL persistence, appointment tracking and a complete job-status workflow.',
    tags: ['Full Web App', 'Portfolio Demo', 'Job Management'],
    live: 'https://fieldflow-property-care-c1beac7768c8.herokuapp.com/',
    desktopImage: '/projects/fieldflow-desktop.png',
    mobileImage: '/projects/fieldflow-mobile.png',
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
  },
  {
    slug: 'soundsgood',
    title: 'SoundsGood',
    seoTitle: 'Travel Planning SaaS Case Study',
    seoDescription:
      'A full-stack case study of SoundsGood, a live travel-planning SaaS product covering strategy, UX, application development and deployment.',
    contextLabel: 'Live SaaS product',
    summary:
      'A travel-planning SaaS product I co-founded and built from scratch, spanning product strategy, UX, full-stack development, deployment and ongoing iteration.',
    tags: ['Full Web App', 'Co-Founder', 'SaaS Product'],
    live: 'https://www.soundsgoodofficial.co.uk/',
    desktopImage: '/projects/soundsgood-desktop.png',
    mobileImage: '/projects/soundsgood-mobile.png',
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
  },
  {
    slug: 'mental-wellness',
    title: 'Mental Wellness',
    seoTitle: 'Accessible Mental Health Website Case Study',
    seoDescription:
      'An accessibility-led case study showing how a clear, dependency-free website can signpost people to established UK mental-health support.',
    contextLabel: 'Independent support guide',
    summary:
      'A dependency-free UK mental-health support guide designed around urgent routes, accessible navigation and clear next steps.',
    tags: ['Accessibility', 'Content Strategy', 'Frontend'],
    live: 'https://egg3552.github.io/mentalhealth-project/',
    desktopImage: '/projects/mental-health-desktop.png',
    mobileImage: '/projects/mental-health-mobile.png',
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
  },
  {
    slug: 'northbridge-accountancy',
    title: 'Northbridge Accountancy',
    seoTitle: 'Accountancy Website Case Study',
    seoDescription:
      'A bespoke accountancy website concept demonstrating clear service positioning, pricing, trust signals and responsive enquiry journeys.',
    contextLabel: 'Fictional business concept',
    summary:
      'A professional-services website concept exploring trust, service clarity, pricing and conversion for a modern accountancy practice.',
    tags: ['Business Website', 'UI Design', 'Frontend'],
    live: 'https://egg3552.github.io/accountancy-portfolio-piece/',
    desktopImage: '/projects/accountancy-desktop.png',
    mobileImage: '/projects/accountancy-mobile.png',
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
  },
  {
    slug: 'ashworth-hale-solicitors',
    title: 'Ashworth & Hale Solicitors',
    seoTitle: 'Solicitor Website Design Case Study',
    seoDescription:
      'A solicitor website design concept combining plain-language practice areas, fixed-fee information and responsive enquiry journeys.',
    contextLabel: 'Fictional business concept',
    summary:
      'A boutique legal-services website concept with partner-led practice areas, fixed-fee information and plain-language guidance.',
    tags: ['Professional Services', 'Web Design', 'Frontend'],
    live: 'https://egg3552.github.io/solicitor-portfolio-piece/',
    desktopImage: '/projects/solicitor-desktop.png',
    mobileImage: '/projects/solicitor-mobile.png',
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
  },
  {
    slug: 'luna-stone-cafe',
    title: 'Luna & Stone Café',
    seoTitle: 'Café Website Design Case Study',
    seoDescription:
      'A café website design concept combining menus, opening hours, atmosphere and responsive visit information for an independent brand.',
    contextLabel: 'Fictional hospitality concept',
    summary:
      'A warm hospitality website concept presenting menus, atmosphere, opening hours and a future click-and-collect journey.',
    tags: ['Hospitality', 'Web Design', 'Frontend'],
    live: 'https://egg3552.github.io/cafe-portfolio-piece/',
    desktopImage: '/projects/cafe-desktop.png',
    mobileImage: '/projects/cafe-mobile.png',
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
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
