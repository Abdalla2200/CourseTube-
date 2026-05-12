import { motion } from "framer-motion";
import { AlertCircle, RefreshCw } from "lucide-react";

type ErrorHandlerProps = {
  /** Shown as the main heading */
  title?: string;
  /** Shown below the title — pass API or user-facing copy */
  message?: string;
  /** Called when the user taps retry */
  onRetry?: () => void;
  /** Wider min-height for full-section states */
  fullPage?: boolean;
  className?: string;
};

export default function ErrorHandler({
  title = "Couldn’t load this content",
  message = "Check your connection and try again. If the problem persists, the service may be temporarily unavailable.",
  onRetry,
  fullPage = false,
  className = "",
}: ErrorHandlerProps) {
  return (
    <div
      role="alert"
      aria-live="polite"
      className={`flex w-full justify-center px-4 ${fullPage ? "min-h-[50vh] items-center py-16" : "py-10"} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="relative overflow-hidden rounded-2xl border border-red-500/25 bg-secondary-bg p-6 sm:p-8 shadow-lg shadow-black/25">
          <div
            className="pointer-events-none absolute right-0 top-0 h-32 w-32 translate-x-1/3 -translate-y-1/3 rounded-full bg-red-500/10 blur-2xl"
            aria-hidden
          />

          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
              <AlertCircle className="h-6 w-6" aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-semibold text-primary-tx">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-secondary-tx">
                {message}
              </p>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-muted transition hover:bg-accent/85"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden />
                  Try again
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
