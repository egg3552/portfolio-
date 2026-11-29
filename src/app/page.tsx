import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import TrustSignals from '@/components/TrustSignals';
import Delivery from '@/components/Delivery';
import Pricing from '@/components/Pricing';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import {
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  WEBSITE_ID,
  absoluteUrl,
} from '@/lib/site';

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
        'Founder of M.A. Studio, building custom web, iOS and Android applications for clients.',
      sameAs: ['https://github.com/egg3552'],
      worksFor: { '@id': ORGANIZATION_ID },
      knowsAbout: [
        'Full-Stack Development',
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
    },
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: 'matthewalden2@gmail.com',
      founder: { '@id': PERSON_ID },
      description: SITE_DESCRIPTION,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/og-ma-studio-apps.png'),
        width: 1200,
        height: 630,
      },
      sameAs: ['https://github.com/egg3552'],
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      knowsAbout: [
        'iOS App Development',
        'Android App Development',
        'Custom Web Application Development',
        'Tailored SEO',
        'Product Design',
      ],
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
  ],
};

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <JsonLd data={homepageJsonLd} />
      <Navigation />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <Projects />
        <TrustSignals />
        <Delivery />
        <Pricing />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
