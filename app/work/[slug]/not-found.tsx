import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">404</p>
      <h1 className="mt-4 font-display text-display-md text-white">
        Case study not found.
      </h1>
      <p className="mt-4 max-w-md text-white/60">
        That engagement doesn&apos;t exist (yet). Let&apos;s head back to the work.
      </p>
      <Link
        href="/#work"
        className="mt-10 rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink hover:bg-gold-400"
      >
        Back to Work
      </Link>
    </div>
  );
}
