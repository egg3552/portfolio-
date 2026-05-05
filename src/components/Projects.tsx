import { Code, ExternalLink } from 'lucide-react';
import Image from 'next/image';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  live?: string;
  github?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Sounds Good Official',
    description: 'Official website for Sounds Good, showcasing the brand and latest updates.',
    image: '/projects/soundsgood.svg',
    tags: ['Web Design', 'UI/UX', 'Frontend'],
    live: 'https://www.soundsgoodofficial.co.uk/',
  },
  {
    id: 2,
    title: 'Mental Health Project',
    description: 'A mental health awareness site with resources and guidance for wellbeing.',
    image: '/projects/mentalhealth.svg',
    tags: ['Accessibility', 'Content Strategy', 'Frontend'],
    live: 'https://egg3552.github.io/mentalhealth-project/#resources',
  },
  {
    id: 3,
    title: 'Boardwalk Games',
    description: 'A playful landing page for Boardwalk Games with a focus on community and fun.',
    image: '/projects/boardwalk-games.svg',
    tags: ['Landing Page', 'UI Design', 'Frontend'],
    live: 'https://egg3552.github.io/boardwalk-games/index.html',
  },
  {
    id: 4,
    title: 'Accountancy Portfolio',
    description: 'A professional portfolio site for accountancy services and client trust.',
    image: '/projects/accountancy-portfolio.svg',
    tags: ['Business Website', 'UI Design', 'Frontend'],
    live: 'https://egg3552.github.io/accountancy-portfolio-piece/',
  },
  {
    id: 5,
    title: 'Ashworth & Hale Solicitors',
    description: 'A professional site for a boutique London law firm, with partner-led services, fixed-fee pricing and clear plain-language guidance.',
    image: '/projects/ashworth-hale.svg',
    tags: ['Professional Services', 'Web Design', 'Frontend'],
    live: 'https://egg3552.github.io/solicitor-portfolio-piece/',
  },
  {
    id: 6,
    title: 'Cafe Portfolio Piece',
    description: 'A warm, welcoming cafe website concept highlighting menus, atmosphere, and seasonal specials.',
    image: '/projects/cafe-portfolio.svg',
    tags: ['Hospitality', 'Web Design', 'Frontend'],
    live: 'https://egg3552.github.io/cafe-portfolio-piece/',
  },
  // Add your projects here in this format:
  // {
  //   id: 1,
  //   title: 'Project Name',
  //   description: 'Project description',
  //   image: 'https://images.unsplash.com/...',
  //   tags: ['Tag1', 'Tag2'],
  //   live: 'https://example.com',
  //   github: 'https://github.com/...',
  // },
];

export default function Projects() {
  return (
  <section id="projects" className="py-20 px-6 sm:px-8 bg-slate-900 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 px-4 sm:px-0">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 text-glow">Featured Projects</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A selection of my work, showcasing my skills in creating modern web experiences.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-16 px-4 bg-slate-950/50 border border-slate-800 rounded-xl">
            <p className="text-slate-400 text-lg mb-4">No projects added yet. Stay tuned!</p>
            <p className="text-slate-500">Edit <code className="bg-slate-800 px-2 py-1 rounded">src/components/Projects.tsx</code> to add your projects.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group relative bg-slate-800/50 border border-slate-800 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 transform hover:-translate-y-2"
                style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`, opacity: 0 }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6 relative">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-slate-300 text-sm mb-4 line-clamp-3">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-3 py-1 bg-slate-700 border border-slate-600 text-slate-300 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        <Code size={16} />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
