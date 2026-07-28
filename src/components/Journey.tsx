import { motion } from 'framer-motion';
import { JOURNEY } from '../data/content';
import Container from './Container';
import SectionHeading from './SectionHeading';

export default function Journey() {
  return (
    <section id="journey" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="My Journey"
          title="How I actually got here"
          description="Roughly the order it happened in. Some of these took a weekend, some took way longer than I'd like to admit."
        />

        <div className="relative mt-16 pl-2">
          <div className="absolute left-[27px] top-0 h-full w-px bg-gradient-to-b from-brass via-border to-transparent sm:left-[31px]" />

          <ol className="space-y-10">
            {JOURNEY.map((item, i) => (
              <motion.li
                key={item.year}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="relative flex gap-6 sm:gap-8"
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-2 font-mono text-sm font-semibold text-brass sm:h-16 sm:w-16">
                  {item.year}
                </div>
                <div className="glass flex-1 rounded-2xl p-5 sm:p-6">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
