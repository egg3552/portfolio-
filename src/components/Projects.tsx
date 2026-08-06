import { ArrowUpRight, Code } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  live?: string;
  github?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Sounds Good Official',
    description: 'A SaaS product I co-founded and built from scratch, spanning product strategy, UX, full-stack development, deployment, and ongoing iteration.',
    tags: ['Full Web App', 'Co-Founder', 'Full-Stack Product'],
    live: 'https://www.soundsgoodofficial.co.uk/',
  },
  {
    id: 7,
    title: 'FieldFlow Property Care',
    description: 'A full-stack property-care booking and job-management application featuring secure authentication, customer and administrator portals, role-based permissions, PostgreSQL persistence, appointment tracking and a complete job-status workflow.',
    tags: ['Full Web App', 'Portfolio Demo', 'Job Management'],
    live: 'https://fieldflow-property-care-c1beac7768c8.herokuapp.com/',
  },
  {
    id: 2,
    title: 'Mental Health Project',
    description: 'A mental health awareness site with resources and guidance for wellbeing.',
    tags: ['Accessibility', 'Content Strategy', 'Frontend'],
    live: 'https://egg3552.github.io/mentalhealth-project/#resources',
  },
  {
    id: 4,
    title: 'Accountancy Portfolio',
    description: 'A professional portfolio site for accountancy services and client trust.',
    tags: ['Business Website', 'UI Design', 'Frontend'],
    live: 'https://egg3552.github.io/accountancy-portfolio-piece/',
  },
  {
    id: 5,
    title: 'Ashworth & Hale Solicitors',
    description: 'A professional site for a boutique London law firm, with partner-led services, fixed-fee pricing and clear plain-language guidance.',
    tags: ['Professional Services', 'Web Design', 'Frontend'],
    live: 'https://egg3552.github.io/solicitor-portfolio-piece/',
  },
  {
    id: 6,
    title: 'Cafe Portfolio Piece',
    description: 'A warm, welcoming cafe website concept highlighting menus, atmosphere, and seasonal specials.',
    tags: ['Hospitality', 'Web Design', 'Frontend'],
    live: 'https://egg3552.github.io/cafe-portfolio-piece/',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="page-gutter scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <header className="grid gap-8 border-b border-line pb-10 sm:pb-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="section-label text-accent">Selected work</p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl">
              Featured Projects
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              Working products and focused portfolio pieces, each linked directly to the live experience.
            </p>
          </div>
        </header>

        <div className="grid gap-x-8 gap-y-14 pt-10 sm:gap-y-16 sm:pt-14 xl:grid-cols-2 xl:gap-y-24">
          {projects.map((project, index) => {
            const preview = (
              <div className="flex min-h-[19rem] flex-col justify-between border border-line bg-paper-deep p-6 transition-colors duration-300 group-hover:bg-[#e1dccf] sm:aspect-[16/9] sm:min-h-0 sm:p-8 xl:aspect-[3/2]">
                <div className="flex items-center justify-between">
                  <span className="section-label text-muted">Project {String(index + 1).padStart(2, '0')}</span>
                  {project.live && (
                    <span className="flex h-10 w-10 items-center justify-center border border-ink text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </span>
                  )}
                </div>
                <div>
                  <p className="mb-5 font-mono text-xs uppercase tracking-[0.12em] text-accent">
                    {project.tags.join(' · ')}
                  </p>
                  <h3 className="max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-4xl xl:text-5xl">
                    {project.title}
                  </h3>
                </div>
              </div>
            );

            return (
              <article key={project.id} className="group">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    aria-label={`View ${project.title} live`}
                  >
                    {preview}
                  </a>
                ) : (
                  preview
                )}

                <div className="mt-5 border-t border-line pt-5">
                  <p className="max-w-xl text-sm leading-6 text-muted">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                      >
                        Visit live project
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 border-b border-ink text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                      >
                        Code
                        <Code size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
