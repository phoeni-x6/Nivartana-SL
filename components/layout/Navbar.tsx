
"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop by Collection", href: "/collections" },
  { name: "Shop by Ritual", href: "/rituals" },
  { name: "Our Story", href: "/story" },
  { name: "Science of Hela Wedakama", href: "/heritage" },
  { name: "Journal & Podcast", href: "/journal" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full">
      {/* Announcement Bar */}
      <div className="bg-brand-olive px-4 py-3 text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-brand-cream sm:text-xs">
          Nivartana comes home. With something new. With more to say.
          <span className="mx-2 text-brand-cream/50">·</span>
          <span className="text-brand-cream/80">
            The wisdom of our ancestors, in every pack
          </span>
        </p>
      </div>

      {/* Main Navbar */}
      <nav className="border-b border-brand-cream/10 bg-brand-espresso">
        <div className="mx-auto flex min-h-[90px] max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">

          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex shrink-0 flex-col"
            onClick={() => setMenuOpen(false)}
          >
            <span className="font-serif text-2xl font-semibold tracking-[0.22em] text-brand-cream transition-colors group-hover:text-brand-cream/80 sm:text-3xl">
              NIVARTANA
            </span>

            <span className="mt-1 text-[9px] uppercase tracking-[0.34em] text-brand-cream/60">
              Back to the Roots
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group relative whitespace-nowrap py-2 text-[11px] font-medium tracking-wide text-brand-cream/75 transition-colors duration-300 hover:text-brand-cream"
              >
                {link.name}

                <span className="absolute bottom-0 left-0 h-px w-0 bg-brand-cream transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center border border-brand-cream/20 text-brand-cream transition-colors hover:bg-brand-olive xl:hidden"
          >
            {menuOpen ? (
              <FiX size={21} />
            ) : (
              <FiMenu size={21} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`overflow-hidden border-t border-brand-cream/10 bg-brand-espresso transition-all duration-300 xl:hidden ${
            menuOpen
              ? "max-h-[500px] opacity-100"
              : "max-h-0 border-t-0 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-[1440px] px-6 py-3 sm:px-8">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between border-b border-brand-cream/10 py-4 text-sm text-brand-cream/80 transition-colors last:border-b-0 hover:text-brand-cream"
              >
                <span>
                  <span className="mr-4 text-[10px] text-brand-cream/35">
                    0{index + 1}
                  </span>
                  {link.name}
                </span>

                <FiArrowUpRight
                  className="text-brand-cream/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-cream"
                  size={16}
                />
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
