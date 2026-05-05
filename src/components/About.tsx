import { CheckCircle, Code, Database, ExternalLink, Server } from 'lucide-react';
import certificates from '@/data/certificate.json';

const skills = [
  { category: 'Frontend', icon: <Code size={20} />, items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap', 'jQuery'] },
  { category: 'Backend', icon: <Server size={20} />, items: ['Python', 'Django', 'Flask', 'Node.js'] },
  { category: 'Databases', icon: <Database size={20} />, items: ['PostgreSQL', 'MongoDB', 'MySQL'] },
  { category: 'Tools & Deployment', icon: <CheckCircle size={20} />, items: ['Git', 'GitHub', 'Heroku', 'AWS', 'Docker'] },
];

export default function About() {
  return (
  <section id="about" className="py-20 px-6 sm:px-8 bg-slate-950 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-glow">About Me</h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            A snapshot of my skills, experience, and what drives me as a developer.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-start">
          {/* Left side - Text */}
          <div className="md:col-span-3 space-y-8">
            <p className="text-base sm:text-lg text-slate-300 mb-4">
              I am a passionate full-stack developer, trained and certified by the Code Institute. My expertise lies in building complete web applications from the ground up, handling everything from the user interface to the server-side logic and database management.
            </p>
            <p className="text-base sm:text-lg text-slate-300 mb-8">
              I specialize in modern technologies and frameworks to create high-quality, scalable, and maintainable websites. I am dedicated to writing clean code and delivering exceptional user experiences.
            </p>

            <div className="space-y-4 bg-slate-900/50 p-6 rounded-lg border border-slate-800">
              <div className="flex items-start gap-3">
                <CheckCircle size={24} className="text-blue-400 flex-shrink-0 mt-1" />
                <span className="text-slate-300">Code Institute Certified Full-Stack Developer</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle size={24} className="text-blue-400 flex-shrink-0 mt-1" />
                <span className="text-slate-300">Expertise in both frontend and backend development</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle size={24} className="text-blue-400 flex-shrink-0 mt-1" />
                <span className="text-slate-300">Focused on building responsive, user-friendly websites</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle size={24} className="text-blue-400 flex-shrink-0 mt-1" />
                <span className="text-slate-300">Committed to clean code and industry best practices</span>
              </div>
            </div>

            <div id="qualifications" className="space-y-4 scroll-mt-24">
              {certificates.map((certificate) => (
                <div key={certificate.id} className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-slate-800 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Certification</p>
                      <h3 className="text-lg font-semibold text-white">{certificate.name}</h3>
                      <p className="text-sm text-slate-400">Issued by {certificate.issuer.name}</p>
                    </div>
                    <a
                      href={certificate.id}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
                    >
                      View credential
                      <ExternalLink size={16} />
                    </a>
                  </div>
                  <div className="p-5 grid sm:grid-cols-[140px_1fr] gap-5 items-center">
                    <img
                      src={certificate.image}
                      alt={`${certificate.issuer.name} certificate`}
                      className="w-full h-auto rounded-lg border border-slate-800"
                      loading="lazy"
                    />
                    <div className="space-y-2">
                      <p className="text-sm text-slate-400">Issued to</p>
                      <p className="text-lg font-semibold text-white">{certificate.credentialSubject.name}</p>
                      <p className="text-sm text-slate-400">Completion date</p>
                      <p className="text-base text-slate-200">{certificate.completionDate}</p>
                      <p className="text-sm text-slate-400">{certificate.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Skills */}
          <div className="md:col-span-2 space-y-6">
            {skills.map((skillGroup) => (
              <div key={skillGroup.category} className="bg-slate-900/50 p-4 rounded-lg border border-slate-800">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-4 flex items-center gap-2">
                  {skillGroup.icon}
                  {skillGroup.category}
                </h3>
                {skillGroup.items.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-300 rounded-full text-xs font-medium hover:bg-slate-700 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm">[Add skills for {skillGroup.category}]</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
