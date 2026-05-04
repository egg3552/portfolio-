import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Delivery from '@/components/Delivery';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const SITE_URL = 'https://maportfolio.dev/';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Matthew Alden',
  url: SITE_URL,
  jobTitle: 'Full-Stack Web Developer',
  description:
    'Full-stack web developer building modern, responsive websites and web applications. Code Institute certified.',
  knowsAbout: [
    'Full-Stack Development',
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

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Matthew Alden Portfolio',
  url: SITE_URL,
  inLanguage: 'en-GB',
  author: { '@type': 'Person', name: 'Matthew Alden' },
};

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Navigation />
      <main id="main" className="pt-[calc(4rem+env(safe-area-inset-top))]">
        <Hero />
        <Delivery />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
