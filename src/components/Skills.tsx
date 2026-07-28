import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/content';
import Container from './Container';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Tech Stack"
          title="What I actually build with"
          description="Not a list of every tool I've ever poked at once — just what's open on my machine most weeks."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass group rounded-2xl p-6 transition-colors hover:border-brass/40"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-ink">
                  {group.label}
                </h3>
                <span className="font-mono text-[10px] text-ink-faint">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mb-5 text-xs leading-relaxed text-ink-muted">
                {group.note}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-ink-muted transition-colors group-hover:border-teal/30 group-hover:text-teal"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
