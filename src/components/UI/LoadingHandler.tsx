import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

type LoadingHandlerProps = {
  /** Short line under the spinner */
  message?: string;
  /** Taller layout for main content areas */
  fullPage?: boolean;
  className?: string;
};

export default function LoadingHandler({
  message = "Fetching your content…",
  fullPage = false,
  className = "",
}: LoadingHandlerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`flex w-full flex-col items-center justify-center px-4 ${fullPage ? "min-h-[50vh] py-16" : "py-12"} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col items-center"
      >
        <div className="relative">
          <div
            className="absolute inset-0 rounded-full bg-accent/20 blur-xl"
            aria-hidden
          />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-secondary-bg shadow-inner shadow-black/20">
            <Loader2
              className="h-8 w-8 animate-spin text-accent"
              strokeWidth={2}
              aria-hidden
            />
          </div>
        </div>
        <p className="mt-6 max-w-xs text-center text-sm font-medium text-secondary-tx">
          {message}
        </p>
        <div className="mt-8 flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-accent"
              animate={{ opacity: [0.35, 1, 0.35], y: [0, -4, 0] }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
