
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[680px] items-center justify-center overflow-hidden bg-brand-espresso md:min-h-[780px]">

      {/* Background Image */}
      <div
        className="absolute inset-0 -z-30 scale-105 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=2400&q=90')",
        }}
      />

      {/* Dark Image Overlay */}
      <div className="absolute inset-0 -z-20 bg-[#2B2623]/55" />

      {/* Creative Gradient Fade */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#2B2623]/80 via-[#2B2623]/45 to-[#2B2623]" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#2B2623]/70 via-transparent to-[#2B2623]/70" />

      {/* Decorative Border */}
      <div className="pointer-events-none absolute inset-5 border border-[#FEF8DB]/20 md:inset-8" />

      {/* Hero Content */}
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-8 py-28 text-center">

        {/* Eyebrow */}
        <div className="mb-8 flex items-center gap-4">
          <span className="h-px w-10 bg-[#FEF8DB]/60" />

          <p className="font-body text-[10px] font-medium uppercase tracking-[0.35em] text-[#FEF8DB]/80 md:text-xs">
            From the small farms of Sri Lanka
          </p>

          <span className="h-px w-10 bg-[#FEF8DB]/60" />
        </div>

        {/* Main Heading */}
        <h1 className="font-heading text-5xl font-normal leading-[1.15] tracking-wide text-[#FEF8DB] sm:text-6xl md:text-8xl lg:text-[100px]">
          Back to the
          <span className="mt-2 block italic text-[#FEF8DB]/90">
            Roots
          </span>
        </h1>

        {/* Decorative Element */}
        <div className="my-8 flex items-center gap-3">
          <span className="h-px w-12 bg-[#FEF8DB]/40" />
          <span className="h-2 w-2 rotate-45 border border-[#FEF8DB]/70" />
          <span className="h-px w-12 bg-[#FEF8DB]/40" />
        </div>

        {/* Description */}
        <p className="font-body max-w-2xl text-sm leading-8 text-[#FEF8DB]/85 sm:text-base md:text-lg">
          Hela Wedakama, the indigenous wisdom of Lanka,
          gently carried into modern life.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">

          <Link
            href="/collections"
            className="group flex min-w-[190px] items-center justify-center gap-3 border border-[#FEF8DB] bg-[#FEF8DB] px-8 py-4 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2B2623] transition-all duration-300 hover:border-[#45482D] hover:bg-[#45482D] hover:text-[#FEF8DB]"
          >
            Begin your ritual
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <Link
            href="/story"
            className="group flex min-w-[190px] items-center justify-center gap-3 border border-[#FEF8DB]/60 bg-transparent px-8 py-4 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FEF8DB] transition-all duration-300 hover:border-[#FEF8DB] hover:bg-[#FEF8DB]/10"
          >
            Walk our story
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

        </div>

        {/* Bottom Brand Detail */}
        <div className="mt-20">
          <p className="font-body text-[9px] uppercase tracking-[0.4em] text-[#FEF8DB]/50">
            The wisdom of our ancestors, in every pack
          </p>
        </div>

      </div>
    </section>
  );
}
