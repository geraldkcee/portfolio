import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { PROJECTS } from '../data/content';
import Container from './Container';
import SectionHeading from './SectionHeading';

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Featured Projects"
          title="A few things I've actually shipped"
          description="Some are live and getting real use, some are smaller builds I keep around because I still like them."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
              whileHover={{ y: -6 }}
              className={`glass group relative overflow-hidden rounded-3xl transition-colors ${
                project.accent === 'brass' ? 'hover:border-brass/40' : 'hover:border-teal/40'
              }`}
            >
              {/* screenshot placeholder */}
              <div className="relative h-52 overflow-hidden border-b border-border sm:h-64">
                <div
                  className="absolute inset-0 opacity-90 transition-transform duration-500 group-hover:scale-105"
                  style={{
                    background:
                      project.accent === 'brass'
                        ? 'linear-gradient(135deg, #1A2233 0%, #241B12 60%, #C99A5B22 100%)'
                        : 'linear-gradient(135deg, #1A2233 0%, #10262A 60%, #5EEAD422 100%)',
                  }}
                />
                <div className="absolute inset-0 grid-noise opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className={`font-display text-4xl font-bold tracking-tight opacity-20 sm:text-6xl ${
                      project.accent === 'brass' ? 'text-brass' : 'text-teal'
                    }`}
                  >
                    {project.title}
                  </span>
                </div>
                <div className="absolute left-4 top-4 rounded-full bg-bg/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted backdrop-blur">
                  Preview
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {project.title}
                    </h3>
                    <p
                      className={`mt-1 font-mono text-[11px] uppercase tracking-wider ${
                        project.accent === 'brass' ? 'text-brass' : 'text-teal'
                      }`}
                    >
                      {project.tag}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] text-ink-faint"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={project.demoUrl}
                    className="flex items-center gap-1.5 rounded-full bg-brass px-4 py-2 text-xs font-semibold text-bg transition-transform hover:-translate-y-0.5"
                  >
                    Live Demo
                    <FiArrowUpRight />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-teal/50 hover:text-teal"
                  >
                    <FiGithub />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
