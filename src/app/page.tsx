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

const SITE_URL = 'https://maportfolio.dev/';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Matthew Alden',
  url: SITE_URL,
  jobTitle: 'Full-Stack Developer and SaaS Co-Founder',
  description:
    'Founder of M.A. Studio, delivering bespoke brochure websites, full web applications, and product-specific SEO.',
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
};

const studioJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'M.A. Studio',
  url: SITE_URL,
  founder: { '@type': 'Person', name: 'Matthew Alden' },
  description:
    'Founder-led studio building bespoke brochure websites, full web applications, and tailored SEO for each product.',
  knowsAbout: [
    'Brochure Website Development',
    'Full-Stack Web Applications',
    'Tailored SEO',
    'Product Design',
  ],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'M.A. Studio | Bespoke Websites, Web Apps & Tailored SEO',
  url: SITE_URL,
  inLanguage: 'en-GB',
  publisher: { '@type': 'Organization', name: 'M.A. Studio' },
};

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(studioJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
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
