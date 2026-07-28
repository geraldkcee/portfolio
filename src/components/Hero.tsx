import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { FiMail } from "react-icons/fi";
import Container from "./Container";

const STATS = [
  { label: "Products shipped", value: "5+" },
  { label: "Core stack", value: "React / TS" },
  { label: "Also runs on", value: "Node / Mongo" },
];

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-32 pb-20"
    >
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
            >
              Hi, I'm Kelechi.
              <br />I build{" "}
              <span className="text-gradient">modern web applications</span> and
              AI-powered digital products.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              I'm a Fullstack web developer. I like digging until I find the
              problem underneath a product idea, then building something that
              actually fixes it — without turning it into a six-month project.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="group flex items-center gap-2 rounded-full bg-brass px-6 py-3.5 text-sm font-semibold text-bg shadow-lg shadow-brass/20 transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                View My Work
                <HiArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-teal/60 hover:text-teal"
              >
                <FiMail />
                Contact Me
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-wider text-ink-faint"
            >
              <span>React &amp; TypeScript</span>
              <span className="h-1 w-1 rounded-full bg-ink-faint" />
              <span>Node.js &amp; MongoDB</span>
              <span className="h-1 w-1 rounded-full bg-ink-faint" />
              <span>AI-Integrated Products</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div
              className="absolute -top-10 -right-6 h-40 w-40 rounded-full opacity-25 blur-[70px]"
              style={{
                background:
                  "radial-gradient(circle, #C99A5B 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full opacity-20 blur-[70px]"
              style={{
                background:
                  "radial-gradient(circle, #5EEAD4 0%, transparent 70%)",
              }}
            />

            <div className="glass relative overflow-hidden rounded-3xl p-8 shadow-2xl shadow-black/30">
              <span className="absolute left-0 top-0 h-10 w-px bg-gradient-to-b from-brass to-transparent" />
              <span className="absolute left-0 top-0 h-px w-10 bg-gradient-to-r from-brass to-transparent" />
              <span className="absolute bottom-0 right-0 h-10 w-px bg-gradient-to-t from-teal to-transparent" />
              <span className="absolute bottom-0 right-0 h-px w-10 bg-gradient-to-l from-teal to-transparent" />

              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brass to-brass-light font-display text-2xl font-bold text-bg">
                  K.
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-ink">
                    Kelechi
                  </p>
                  <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
                    Software Engineer
                  </p>
                </div>
              </div>

              <div className="my-6 h-px w-full bg-border" />

              <p className="text-sm leading-relaxed text-ink-muted">
                Full-stack developer focused on React, TypeScript, and
                AI-integrated products — currently building tools for importers
                and small business owners.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-border bg-surface px-2 py-3 text-center"
                  >
                    <p className="font-display text-sm font-semibold text-brass-light">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase leading-tight tracking-wider text-ink-faint">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
