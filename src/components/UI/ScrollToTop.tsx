import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SHOW_AFTER_PX = 320;

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 right-6 z-50 md:bottom-12 md:right-10"
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
        >
          <motion.button
            type="button"
            onClick={scrollTop}
            aria-label="Scroll to top"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="group relative flex size-12 items-center justify-center rounded-2xl bg-secondary-bg text-accent shadow-lg shadow-accent/25 ring-1 ring-accent/40 transition-shadow hover:shadow-xl hover:shadow-accent/35 hover:ring-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:size-14"
          >
            <span className="absolute inset-0 rounded-2xl bg-linear-to-t from-accent/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <svg
              aria-hidden
              className="relative size-6 md:size-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.25}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
