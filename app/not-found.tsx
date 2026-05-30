import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
        404
      </p>
      <h1 className="mt-4 font-display text-display-md text-white">
        Off the map.
      </h1>
      <p className="mt-4 max-w-md text-white/60">
        The page you&apos;re looking for doesn&apos;t exist — let&apos;s get you back home.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink hover:bg-gold-400"
      >
        Return home
      </Link>
    </div>
  );
}
