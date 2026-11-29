import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <span className="rounded-full bg-accent px-4 py-1 font-mono text-xs font-bold text-accent-foreground">
        404
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        The page or project case study you are looking for could not be found.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>
    </main>
  );
}
