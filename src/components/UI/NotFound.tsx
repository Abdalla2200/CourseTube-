import { motion } from "framer-motion";
import { Home, RefreshCw } from "lucide-react";
import {
  isRouteErrorResponse,
  Link,
  useRouteError,
  useNavigate,
} from "react-router-dom";

export default function NotFound() {
  const error = useRouteError();
  const navigate = useNavigate();

  let title = "Something went wrong";
  let description =
    "We hit a snag while loading this route. Try going back or return home.";
  let code: string | number = "—";

  if (isRouteErrorResponse(error)) {
    code = error.status;
    if (error.status === 404) {
      title = "Page not found";
      description =
        "This path doesn’t exist or may have moved. Double-check the URL or head home.";
    } else {
      title = `Error ${error.status}`;
      description =
        typeof error.statusText === "string" && error.statusText.length > 0
          ? error.statusText
          : "The app couldn’t complete this navigation.";
    }
  } else if (error instanceof Error) {
    title = "Something went wrong";
    description = error.message;
    code = "!";
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg"
      >
        <div className="relative overflow-hidden rounded-2xl border border-border bg-secondary-bg p-8 sm:p-10 shadow-lg shadow-black/30">
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/10 blur-2xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-tertiary/40 blur-3xl"
            aria-hidden
          />

          <p className="text-6xl sm:text-7xl font-bold tracking-tighter text-accent/90 tabular-nums">
            {code}
          </p>
          <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-primary-tx">
            {title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-secondary-tx">
            {description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-muted transition hover:bg-accent/85"
            >
              <Home className="h-4 w-4" aria-hidden />
              Back to home
            </Link>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-tertiary bg-primary-bg px-5 py-3 text-sm font-semibold text-primary-tx transition hover:border-accent/40 hover:text-accent"
            >
              <RefreshCw className="h-4 w-4" aria-hidden />
              Go back
            </button>
          </div>

          <p className="mt-10 text-center text-sm text-secondary-tx">
            <span className="font-semibold text-accent">Course</span>
            <span className="text-primary-tx">Flow</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
