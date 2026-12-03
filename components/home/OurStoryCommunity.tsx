
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiPlay,
  FiFeather,
  FiPackage,
  FiUsers,
  FiHeart,
  FiHeadphones,
  FiMail,
} from "react-icons/fi";

const STORY_LINK =
  "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Story.dc.html";

const STORE_LINK =
  "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/WhereToBuy.dc.html";

const DARK_ARTWORK =
  "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/nivartana_design_white.png";

const LIGHT_ARTWORK =
  "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/nivartana_design.png";

export default function OurStoryCommunity() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleNewsletterSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!email.trim()) return;

    setMessage(
      "The newsletter form is ready. Connect your email service to start collecting subscribers."
    );
  };

  return (
    <section className="overflow-hidden bg-[#F1EBD8] text-[#2B2623]">

      {/* =========================================
          01 — OUR FARMERS
      ========================================== */}
      <div className="relative overflow-hidden px-5 py-20 md:px-10 md:py-28">

        {/* Light artwork watermark */}
        <div
          className="pointer-events-none absolute -right-20 top-10 hidden h-[500px] w-[500px] bg-contain bg-no-repeat opacity-[0.045] lg:block"
          style={{
            backgroundImage: `url('${LIGHT_ARTWORK}')`,
            backgroundPosition: "right top",
          }}
        />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-12 max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C57E7A]" />
              <span className="font-body text-[10px] font-medium uppercase tracking-[0.3em] text-[#8C514B]">
                Our farmers
              </span>
            </div>

            <h2 className="font-heading text-4xl leading-tight sm:text-5xl md:text-6xl">
              Every herb has a name, a village and a{" "}
              <span className="italic text-[#8C514B]">
                family behind it.
              </span>
            </h2>
          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

            {/* Farmer image */}
            <div className="relative min-h-[350px] overflow-hidden bg-[#D8CEB5] md:min-h-[480px]">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1592982537447-6f2a6a0b2b7c?auto=format&fit=crop&w=1400&q=85')",
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#2B2623]/65 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 text-[#FEF8DB] md:bottom-9 md:left-9">
                <span className="font-body text-[9px] uppercase tracking-[0.25em] text-[#E5B1A8]">
                  Grown in Sri Lanka
                </span>

                <h3 className="mt-2 font-subheading text-3xl md:text-4xl">
                  From their hands to yours.
                </h3>
              </div>

              <div className="absolute left-0 top-0 h-16 w-16 border-l border-t border-[#FEF8DB]/60" />
              <div className="absolute bottom-0 right-0 h-16 w-16 border-b border-r border-[#FEF8DB]/60" />
            </div>

            {/* Farmer story */}
            <div className="flex flex-col justify-center py-3 lg:py-8">
              <div className="mb-8">
                <span className="font-body text-[9px] font-medium uppercase tracking-[0.25em] text-[#9A796D]">
                  A story from the soil
                </span>

                <div className="mt-5 border-l-2 border-[#C57E7A] pl-6">
                  <p className="font-subheading text-2xl italic leading-relaxed text-[#454034] md:text-3xl">
                    “Farmer&apos;s quote, in their own words.”
                  </p>
                </div>

                <p className="mt-6 font-body text-xs leading-6 text-[#8B806D]">
                  Add the farmer&apos;s actual words here, preserving their
                  voice and story.
                </p>
              </div>

              <div className="border-y border-[#2B2623]/15 py-5">
                <span className="font-body text-[9px] uppercase tracking-[0.2em] text-[#8C514B]">
                  Meet the grower
                </span>

                <h3 className="mt-2 font-subheading text-2xl">
                  [First name]
                </h3>

                <p className="mt-2 font-body text-xs leading-6 text-[#766B5D]">
                  [Village], Sabaragamuwa · grows [herb]
                </p>
              </div>

              <div className="mt-7 flex items-start gap-4">
                <FiFeather
                  size={21}
                  strokeWidth={1.4}
                  className="mt-1 shrink-0 text-[#8C514B]"
                />

                <p className="max-w-sm font-body text-sm leading-7 text-[#665D50]">
                  Grown by small farmers, packed with care in Ratnapura.
                </p>
              </div>

              <Link
                href={STORY_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex w-fit items-center gap-8 border-b border-[#8C514B] pb-3 font-body text-[10px] font-medium uppercase tracking-[0.2em] text-[#8C514B] transition-colors hover:text-[#542020]"
              >
                From soil to pack
                <FiArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          02 — OUR JOURNEY
      ========================================== */}
      <div className="relative isolate overflow-hidden bg-[#2B2623] px-5 py-20 text-[#FEF8DB] md:px-10 md:py-28">

        {/* White artwork for dark background */}
        <div
          className="pointer-events-none absolute -right-16 top-1/2 h-[650px] w-[650px] -translate-y-1/2 bg-contain bg-no-repeat opacity-[0.075]"
          style={{
            backgroundImage: `url('${DARK_ARTWORK}')`,
            backgroundPosition: "right center",
          }}
        />

        <div
          className="pointer-events-none absolute bottom-0 left-0 h-64 w-full opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(69,72,45,0.16), transparent)",
          }}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2B2623] via-[#2B2623]/95 to-[#2B2623]/70" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C57E7A]" />
              <span className="font-body text-[10px] font-medium uppercase tracking-[0.3em] text-[#D49A91]">
                The brand loved in Europe since 2021
              </span>
            </div>

            <h2 className="max-w-2xl font-heading text-4xl leading-[1.15] sm:text-5xl md:text-6xl">
              Started in Germany in 2021.
              <br />
              <span className="italic text-[#D49A91]">
                Coming back home to Lanka in 2026.
              </span>
            </h2>

            <p className="mt-7 max-w-xl font-body text-sm leading-8 text-[#D8CEB5] md:text-base">
              Nivartana began with a simple wish: to bring back the plants,
              recipes and rituals of our ancestors, and share them with care.
              The brand loved in Europe now returns to the land it came from.
            </p>

            <Link
              href={STORY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-8 bg-[#C57E7A] px-6 py-4 font-body text-[10px] font-medium uppercase tracking-[0.18em] text-[#2B2623] transition-colors hover:bg-[#FEF8DB]"
            >
              Walk our story
              <FiArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Journey timeline */}
          <div className="relative border-l border-[#C57E7A]/50 py-5 pl-8 md:pl-12">
            <div className="mb-16">
              <span className="font-body text-[10px] uppercase tracking-[0.25em] text-[#D49A91]">
                The beginning
              </span>

              <h3 className="mt-3 font-heading text-5xl md:text-6xl">
                2021
              </h3>

              <p className="mt-3 font-body text-sm leading-6 text-[#BEB19A]">
                Nivartana begins its journey in Germany.
              </p>
            </div>

            <div className="relative">
              <span className="font-body text-[10px] uppercase tracking-[0.25em] text-[#D49A91]">
                The return
              </span>

              <h3 className="mt-3 font-heading text-5xl text-[#D49A91] md:text-6xl">
                2026
              </h3>

              <p className="mt-3 font-body text-sm leading-6 text-[#BEB19A]">
                Bringing the story back home to Sri Lanka.
              </p>
            </div>

            <div className="absolute -left-[5px] top-7 h-[9px] w-[9px] bg-[#C57E7A]" />
            <div className="absolute -left-[5px] bottom-7 h-[9px] w-[9px] bg-[#C57E7A]" />
          </div>
        </div>
      </div>

      {/* =========================================
          03 — PODCAST
      ========================================== */}
      <div className="relative isolate overflow-hidden px-5 py-20 md:px-10 md:py-24">

        {/* Light artwork watermark */}
        <div
          className="pointer-events-none absolute -right-24 top-0 hidden h-[520px] w-[520px] bg-contain bg-no-repeat opacity-[0.045] lg:block"
          style={{
            backgroundImage: `url('${LIGHT_ARTWORK}')`,
            backgroundPosition: "right top",
          }}
        />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-[#C57E7A]" />
                <span className="font-body text-[10px] font-medium uppercase tracking-[0.3em] text-[#8C514B]">
                  Podcast · Return to the Roots
                </span>
              </div>

              <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl">
                Stories worth{" "}
                <span className="italic text-[#8C514B]">listening to.</span>
              </h2>
            </div>

            <FiHeadphones
              size={34}
              strokeWidth={1}
              className="hidden text-[#8C514B] md:block"
            />
          </div>

          <div className="grid overflow-hidden border border-[#2B2623]/15 bg-[#FEF8DB] md:grid-cols-[0.9fr_1.1fr]">

            {/* Podcast image */}
            <div className="relative min-h-[260px] overflow-hidden bg-[#45482D] md:min-h-[350px]">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=85')",
                }}
              />

              <div className="absolute inset-0 bg-[#2B2623]/30" />

              <div className="absolute bottom-6 left-6 flex items-center gap-3 text-[#FEF8DB]">
                <span className="flex h-12 w-12 items-center justify-center border border-[#FEF8DB]/60 bg-[#2B2623]/30">
                  <FiPlay size={17} />
                </span>

                <span className="font-body text-[9px] uppercase tracking-[0.2em]">
                  Return to the Roots
                </span>
              </div>
            </div>

            {/* Podcast details */}
            <div className="relative flex flex-col justify-center overflow-hidden p-7 md:p-12">

              {/* Small artwork detail */}
              <div
                className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 bg-contain bg-no-repeat opacity-[0.055]"
                style={{
                  backgroundImage: `url('${LIGHT_ARTWORK}')`,
                  backgroundPosition: "right bottom",
                }}
              />

              <div className="relative">
                <span className="font-body text-[9px] font-medium uppercase tracking-[0.25em] text-[#8C514B]">
                  Latest episode
                </span>

                <h3 className="mt-5 max-w-lg font-subheading text-3xl leading-tight md:text-4xl">
                  [Latest episode title]
                </h3>

                <p className="mt-5 max-w-lg font-body text-sm leading-7 text-[#766B5D]">
                  Gentle conversations about rituals, plants and the heritage
                  of Lanka.
                </p>

                <div className="mt-9 flex items-center justify-between border-t border-[#2B2623]/15 pt-5">
                  <span className="flex items-center gap-2 font-body text-xs text-[#8C514B]">
                    <FiHeadphones size={16} />
                    [mm:ss]
                  </span>

                  <span className="font-body text-[9px] uppercase tracking-[0.2em] text-[#9A796D]">
                    Episode details coming soon
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          04 — BRAND PROMISES & STORE
      ========================================== */}
      <div className="relative isolate overflow-hidden bg-[#45482D] px-5 py-16 text-[#FEF8DB] md:px-10 md:py-20">

        {/* White artwork for olive background */}
        <div
          className="pointer-events-none absolute -right-16 top-1/2 h-[480px] w-[480px] -translate-y-1/2 bg-contain bg-no-repeat opacity-[0.075]"
          style={{
            backgroundImage: `url('${DARK_ARTWORK}')`,
            backgroundPosition: "right center",
          }}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#45482D] via-[#45482D]/95 to-[#45482D]/75" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

            <div className="flex items-start gap-4 border-b border-[#FEF8DB]/20 pb-7 md:border-b-0 md:border-r md:pb-0 md:pr-8">
              <FiHeart
                size={22}
                className="mt-1 shrink-0 text-[#D49A91]"
                strokeWidth={1.4}
              />

              <div>
                <h3 className="font-subheading text-xl">
                  The brand loved in Europe since 2021
                </h3>
                <p className="mt-2 font-body text-xs leading-6 text-[#D8CEB5]">
                  A journey that brings our heritage back home.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-b border-[#FEF8DB]/20 pb-7 md:border-b-0 md:border-r md:px-8 md:pb-0">
              <FiPackage
                size={22}
                className="mt-1 shrink-0 text-[#D49A91]"
                strokeWidth={1.4}
              />

              <div>
                <h3 className="font-subheading text-xl">
                  Packed in Sri Lanka
                </h3>
                <p className="mt-2 font-body text-xs leading-6 text-[#D8CEB5]">
                  Packed with care in Ratnapura.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:pl-8">
              <FiUsers
                size={22}
                className="mt-1 shrink-0 text-[#D49A91]"
                strokeWidth={1.4}
              />

              <div>
                <h3 className="font-subheading text-xl">
                  From small farmers
                </h3>
                <p className="mt-2 font-body text-xs leading-6 text-[#D8CEB5]">
                  Connected to the people who grow our herbs.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#FEF8DB]/20 pt-8 md:flex-row md:items-center">
            <div>
              <span className="font-body text-[9px] uppercase tracking-[0.25em] text-[#D49A91]">
                Find Nivartana
              </span>

              <h3 className="mt-2 font-subheading text-2xl md:text-3xl">
                A little closer to home.
              </h3>

              <p className="mt-2 font-body text-xs leading-6 text-[#D8CEB5]">
                Our store in Bentota & partner stores.
              </p>
            </div>

            <Link
              href={STORE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-8 border border-[#FEF8DB]/40 px-6 py-4 font-body text-[10px] font-medium uppercase tracking-[0.17em] transition-all hover:border-[#C57E7A] hover:bg-[#C57E7A] hover:text-[#2B2623]"
            >
              Find our stores
              <FiArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================
          05 — NEWSLETTER
      ========================================== */}
      <div className="relative isolate overflow-hidden bg-[#FEF8DB] px-5 py-20 md:px-10 md:py-28">

        {/* Original dark artwork for cream background */}
        <div
          className="pointer-events-none absolute -right-12 top-1/2 hidden h-[540px] w-[540px] -translate-y-1/2 bg-contain bg-no-repeat opacity-[0.075] md:block"
          style={{
            backgroundImage: `url('${LIGHT_ARTWORK}')`,
            backgroundPosition: "right center",
          }}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FEF8DB] via-[#FEF8DB]/95 to-[#FEF8DB]/65" />

        <div className="relative mx-auto max-w-3xl text-center">

          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C57E7A]" />

            <span className="font-body text-[10px] font-medium uppercase tracking-[0.3em] text-[#8C514B]">
              Stay connected
            </span>

            <span className="h-px w-10 bg-[#C57E7A]" />
          </div>

          <h2 className="font-heading text-4xl leading-tight sm:text-5xl md:text-6xl">
            Rituals in your{" "}
            <span className="italic text-[#8C514B]">inbox.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg font-body text-sm leading-7 text-[#766B5D]">
            Recipes, plant stories and first news from Adya Rathna.
            A little inspiration from Sri Lanka, delivered with care.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <label className="flex min-h-14 flex-1 items-center gap-3 border border-[#2B2623]/25 bg-[#F1EBD8] px-5 transition-colors focus-within:border-[#C57E7A]">
              <FiMail
                size={17}
                className="shrink-0 text-[#8C514B]"
              />

              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                placeholder="Your e-mail address"
                required
                className="w-full bg-transparent font-body text-sm text-[#2B2623] outline-none placeholder:text-[#9A8E7C]"
              />
            </label>

            <button
              type="submit"
              className="group inline-flex min-h-14 items-center justify-center gap-5 bg-[#542020] px-8 font-body text-[10px] font-medium uppercase tracking-[0.2em] text-[#FEF8DB] transition-colors hover:bg-[#8C514B]"
            >
              Join us
              <FiArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </form>

          {message && (
            <p
              role="status"
              className="mt-4 font-body text-xs leading-6 text-[#8C514B]"
            >
              {message}
            </p>
          )}

          <p className="mt-5 font-body text-[9px] tracking-[0.15em] text-[#9A8E7C]">
            Thoughtful notes, occasional updates. No unnecessary noise.
          </p>
        </div>
      </div>
    </section>
  );
}
