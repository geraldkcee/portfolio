import { motion } from 'framer-motion';
import { BUILDING_AREAS } from '../data/content';
import Container from './Container';
import SectionHeading from './SectionHeading';

export default function Building() {
  return (
    <section className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="What I'm Building"
          title="Where my head's at lately"
          description="If there's a pattern, it's this: find the thing people do by hand out of habit, and make it not need a human anymore."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BUILDING_AREAS.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -5 }}
              className={`glass rounded-2xl p-6 transition-colors hover:border-teal/40 ${
                i === BUILDING_AREAS.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface font-mono text-xs text-teal">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {area.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
