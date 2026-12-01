import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-[#080808] flex items-center justify-center p-6">
      <div className="text-center max-w-md p-8 rounded-2xl card-gold-gradient">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#d4af37] mb-2">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#b8b8b8] mb-6 leading-relaxed">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#d4af37] to-[#f3d56f] text-[#080808] font-semibold px-6 py-2.5 rounded-xl transition hover:shadow-[0_10px_25px_-6px_rgba(212,175,55,0.55)]"
        >
          Return Home
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}
