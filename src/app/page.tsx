import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import TrustSignals from '@/components/TrustSignals';
import Delivery from '@/components/Delivery';
import Pricing from '@/components/Pricing';
import About from '@/components/About';
import HomeFaqAndGuides, { homeFaqs } from '@/components/HomeFaqAndGuides';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import certificates from '@/data/certificate.json';
import { services } from '@/data/services';
import {
  LINKEDIN_URL,
  OG_IMAGE,
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

const sameAsLinks = [
  'https://github.com/egg3552',
  'https://apps.apple.com/gb/developer/matthew-alden/id6829770604',
  'https://www.npmjs.com/package/storevet',
  'https://www.soundsgoodofficial.co.uk/',
  ...(LINKEDIN_URL ? [LINKEDIN_URL] : []),
];

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

const homepageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Matthew Alden',
      url: absoluteUrl('/#about'),
      jobTitle: 'Full-Stack Developer and SaaS Co-Founder',
      description:
        'Founder of M.A. Studio, building custom web, iOS and Android applications for UK clients.',
      sameAs: sameAsLinks,
      worksFor: { '@id': ORGANIZATION_ID },
      knowsAbout: [
        'Full-Stack Development',
        'iOS App Development',
        'Android App Development',
        'App Store & Google Play Compliance',
        'SaaS Product Development',
        'Tailored SEO',
        'React',
        'Next.js',
        'TypeScript',
        'Python',
        'Django',
        'PostgreSQL',
        'Web Design',
      ],
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Code Institute',
        url: 'https://codeinstitute.net/',
      },
      hasCredential: certificates.map((cert) => ({
        '@type': 'EducationalOccupationalCredential',
        name: cert.name,
        url: cert.id,
        datePublished: cert.completionDate,
        recognizedBy: {
          '@type': 'EducationalOrganization',
          name: cert.issuer.name,
          url: 'https://codeinstitute.net/',
        },
      })),
      subjectOf: [
        {
          '@type': 'MobileApplication',
          name: 'Frostoji Kaomoji Keyboard',
          url: absoluteUrl('/work/frostoji/'),
          downloadUrl: 'https://apps.apple.com/gb/app/frostoji-kaomoji-keyboard/id6839859173',
        },
        {
          '@type': 'MobileApplication',
          name: 'SoundsGood Travel',
          url: absoluteUrl('/work/soundsgood-travel/'),
          downloadUrl: 'https://apps.apple.com/gb/app/soundsgood-travel/id6829770602',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'StoreVet',
          url: absoluteUrl('/work/storevet/'),
          codeRepository: 'https://github.com/egg3552/StoreVet',
        },
        {
          '@type': 'WebApplication',
          name: 'SoundsGood',
          url: absoluteUrl('/work/soundsgood/'),
        },
      ],
    },
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      alternateName: 'M.A. Studio UK',
      url: `${SITE_URL}/`,
      email: SITE_EMAIL,
      founder: { '@id': PERSON_ID },
      description: SITE_DESCRIPTION,
      priceRange: '£500–£10,000+',
      image: absoluteUrl(OG_IMAGE),
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(OG_IMAGE),
        width: 1200,
        height: 630,
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'GB',
      },
      sameAs: sameAsLinks,
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      knowsLanguage: 'en-GB',
      knowsAbout: [
        'iOS App Development',
        'Android App Development',
        'Custom Web Application Development',
        'Bespoke Business Websites',
        'Tailored SEO',
        'Product Design',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'M.A. Studio UK App & Website Development Services',
        itemListElement: services.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.shortTitle,
            url: absoluteUrl(`/services/${service.slug}/`),
            description: service.metaDescription,
          },
          ...(service.startingPriceGbp
            ? {
                price: String(service.startingPriceGbp),
                priceCurrency: 'GBP',
              }
            : {}),
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: SITE_NAME,
      alternateName: 'MA Studio',
      url: `${SITE_URL}/`,
      inLanguage: 'en-GB',
      publisher: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: 'en-GB',
      isPartOf: { '@id': WEBSITE_ID },
      about: [{ '@id': ORGANIZATION_ID }, { '@id': PERSON_ID }],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: homeFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={homepageJsonLd} />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <TrustSignals />
        <Services />
        <Projects />
        <Delivery />
        <Pricing />
        <About />
        <HomeFaqAndGuides />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
