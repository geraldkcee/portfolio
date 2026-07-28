import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiCheck, FiCopy, FiDownload, FiGithub, FiLinkedin, FiMail, FiMessageCircle } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';
import { CONTACT_LINKS } from '../data/content';
import Container from './Container';
import SectionHeading from './SectionHeading';

const ICONS: Record<string, React.ReactNode> = {
  mail: <FiMail />,
  github: <FiGithub />,
  linkedin: <FiLinkedin />,
  x: <FaXTwitter />,
  whatsapp: <FiMessageCircle />,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = CONTACT_LINKS[0].value;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something amazing together."
          description="Got a product idea, a process that's held together by hope, or just want to nerd out about React? My inbox is open."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-12 flex max-w-md flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <button
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-brass px-6 py-3.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            {copied ? <FiCheck /> : <FiCopy />}
            {copied ? 'Copied!' : 'Copy Email'}
          </button>
          <a
            href="/resume.pdf"
            download
            className="flex w-full items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-teal/50 hover:text-teal sm:w-auto"
          >
            <FiDownload />
            Download Resume
          </a>
        </motion.div>

        <div className="mx-auto mt-16 grid max-w-3xl gap-4 sm:grid-cols-2">
          {CONTACT_LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-brass/40"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-lg text-brass-light">
                {ICONS[link.icon]}
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                  {link.label}
                </span>
                <span className="block truncate text-sm font-medium text-ink">
                  {link.value}
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
