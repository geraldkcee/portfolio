import { motion } from "framer-motion";
import Container from "./Container";
import SectionHeading from "./SectionHeading";

const PILLARS = [
  {
    title: "Start with a real problem",
    body: "If I can't point to an actual person dealing with the pain, I probably shouldn't be building it yet. That's saved me from a lot of half-finished side projects.",
  },
  {
    title: "AI when it's actually useful",
    body: "I like it best when nobody notices it's AI — it just made the matching, sorting, or summarizing faster than doing it by hand.",
  },
  {
    title: "Care about the boring parts",
    body: "Clean data models, APIs that make sense six months later, an interface that still holds up once it's not just me using it.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="About"
              title="Honestly, I just kept building things until 'developer' was the accurate word for it."
            />
          </div>

          <div className="space-y-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55 }}
              className="text-lg leading-relaxed text-ink-muted"
            >
              I got into this because i like solving real world problems, I
              needed something built and nobody was going to build it for me, so
              I opened a text editor and figured it out badly, one broken layout
              at a time. That habit never really wore off. Somewhere between
              messing with HTML files for fun and shipping full-stack apps.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-lg leading-relaxed text-ink-muted"
            >
              Before I was writing much code, I was doing digital advertising
              and product sourcing from China. Not glamorous either, but it put
              me right next to real business problems — shop owners, importers,
              people juggling WhatsApp and a notebook to run their whole
              operation. I still think about that a lot more than I think about
              whatever framework is trending this month.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="text-lg leading-relaxed text-ink-muted"
            >
              These days that shows up as ELedger, a credit ledger for small
              shop owners who've genuinely never had software built with them in
              mind, and Qiao, which tries to answer "can I actually trust this
              supplier" before someone wires money overseas and finds out the
              hard way. Different problems, same instinct — find the messy
              manual thing and make it boringly reliable.
            </motion.p>

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {PILLARS.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass rounded-2xl p-5 transition-colors hover:border-brass/40"
                >
                  <div className="mb-3 h-1 w-8 rounded-full bg-teal" />
                  <h3 className="font-display text-sm font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
