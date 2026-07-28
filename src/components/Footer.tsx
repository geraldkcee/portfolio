import { motion } from "framer-motion";
import { HiArrowUp } from "react-icons/hi";
import Container from "./Container";

export default function Footer() {
  const scrollTop = () =>
    document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative border-t border-border py-10">
      <Container>
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <p className="font-mono text-xs text-ink-faint">
              © {new Date().getFullYear()} Kelechi. All rights reserved.
            </p>
          </div>

          <motion.button
            onClick={scrollTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink-muted transition-colors hover:border-brass/50 hover:text-brass"
            aria-label="Back to top"
          >
            <HiArrowUp />
          </motion.button>
        </div>
      </Container>
    </footer>
  );
}
