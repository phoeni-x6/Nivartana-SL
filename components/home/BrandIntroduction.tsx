
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  FiUsers,
  FiPackage,
  FiFeather,
  FiHeart,
  FiArrowUpRight,
} from "react-icons/fi";

const designImage =
  "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/nivartana_design.png";

const STORY_LINK =
  "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Story.dc.html";

const brandValues = [
  {
    icon: FiUsers,
    title: "Grown by small farmers",
    description: "Sourced with care from small farms across Sri Lanka.",
  },
  {
    icon: FiPackage,
    title: "Packed by hand",
    description: "Thoughtfully prepared and packed in Ratnapura.",
  },
  {
    icon: FiFeather,
    title: "Rooted in Hela Wedakama",
    description: "Inspired by the indigenous wisdom of our ancestors.",
  },
  {
    icon: FiHeart,
    title: "Made for conscious living",
    description: "A more mindful connection with nature and everyday life.",
  },
];

function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  direction?: "left" | "right" | "up";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const hiddenTransform = {
    left: "translate3d(-35px, 0, 0)",
    right: "translate3d(35px, 0, 0)",
    up: "translate3d(0, 25px, 0)",
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translate3d(0, 0, 0)"
          : hiddenTransform[direction],
        transition: `opacity 850ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 850ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function BrandIntroduction() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F1EBD8] px-5 py-24 text-[#2B2623] md:px-10 md:py-32">

      {/* Background artwork */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.10]"
        style={{
          backgroundImage: `url('${designImage}')`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center 35%",
          backgroundSize: "min(85%, 1000px) auto",
        }}
      />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#F1EBD8]/65" />

      {/* Fine editorial lines */}
      <div className="pointer-events-none absolute left-0 top-[16%] h-px w-full bg-[#45482D]/[0.06]" />
      <div className="pointer-events-none absolute bottom-[19%] left-0 h-px w-full bg-[#45482D]/[0.06]" />

      <div className="mx-auto max-w-7xl">

        {/* 01 — AYUBOWAN */}
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">

          {/* Main greeting */}
          <div className="relative lg:col-span-7">

            <Reveal direction="left">
              <div className="mb-10 flex items-center gap-4">
                <span className="h-px w-12 bg-[#C57E7A]" />
                <span className="font-body text-[10px] uppercase tracking-[0.32em] text-[#8C514B]">
                  A greeting from our home
                </span>
              </div>
            </Reveal>

            <Reveal direction="left" delay={120}>
              <h2 className="font-heading text-[clamp(4.5rem,10vw,9rem)] leading-[0.78] tracking-[-0.055em]">
                Ayuboho
                <span className="mt-3 block pl-[12%] italic text-[#8C514B]">
                  wewa.
                </span>
              </h2>
            </Reveal>

            <Reveal direction="left" delay={250}>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <p className="font-subheading text-3xl font-light text-[#8C514B] md:text-4xl">
                  ආයුබොහෝ වේවා
                </p>

                <span className="hidden h-px w-12 bg-[#45482D]/35 sm:block" />

                <span className="font-body text-[9px] uppercase tracking-[0.25em] text-[#45482D]/65">
                  A wish for a long life
                </span>
              </div>
            </Reveal>

            {/* Small editorial number */}
            <span className="pointer-events-none absolute -bottom-20 right-0 hidden font-heading text-[180px] leading-none text-[#45482D]/[0.035] lg:block">
              01
            </span>
          </div>

          {/* Welcome message */}
          <div className="relative lg:col-span-4 lg:col-start-9 lg:mt-20">

            <Reveal direction="right" delay={180}>
              <div className="border-l border-[#C57E7A] pl-7 md:pl-9">

                <span className="font-body text-[10px] uppercase tracking-[0.28em] text-[#8C514B]">
                  More than a greeting
                </span>

                <p className="mt-7 font-subheading text-2xl leading-[1.55] text-[#2B2623] md:text-3xl">
                  A simple wish.
                  <span className="italic text-[#8C514B]">
                    {" "}A long life.
                  </span>
                  {" "}A welcome that has travelled through generations.
                </p>

                <p className="mt-6 font-body text-sm leading-8 text-[#2B2623]/70">
                  The greeting we have shared for generations, palms gently
                  together, wishing each other a long life. Whether you grew
                  up with it or are hearing it for the first time, welcome home.
                </p>

                <div className="mt-10 flex items-center gap-4">
                  <span className="h-px w-10 bg-[#45482D]/30" />
                  <span className="font-subheading text-sm italic text-[#45482D]/60">
                    Ayubowan · Sri Lanka
                  </span>
                </div>

              </div>
            </Reveal>
          </div>
        </div>

        {/* 02 — THE MEANING OF NIVARTANA */}
        <div className="relative mt-28 border-y border-[#45482D]/20 py-14 md:mt-40 md:py-20">

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">

            {/* Name */}
            <div className="lg:col-span-5">
              <Reveal direction="left">

                <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#8C514B]">
                  The meaning of our name
                </span>

                <h3 className="mt-7 font-heading text-5xl leading-[1.05] tracking-tight md:text-7xl">
                  Nivartana
                </h3>

                <p className="mt-5 font-subheading text-2xl italic text-[#8C514B] md:text-3xl">
                  Where the sun returns.
                </p>

                <div className="mt-9 flex items-center gap-4">
                  <span className="h-px w-12 bg-[#C57E7A]" />
                  <span className="font-body text-[9px] uppercase tracking-[0.25em] text-[#45482D]/60">
                    A name rooted in Lanka
                  </span>
                </div>

              </Reveal>
            </div>

            {/* Story */}
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
              <Reveal direction="right" delay={160}>

                <p className="font-body max-w-xl text-lg leading-[1.9] text-[#2B2623]/75 md:text-xl">
                  Nivartana is the Sinhala word for tropical, the place where
                  the sun turns back.
                </p>

                <p className="mt-6 max-w-xl font-subheading text-2xl italic leading-relaxed text-[#8C514B] md:text-3xl">
                  Like the sun, we return.
                </p>

                <p className="mt-5 max-w-xl font-body text-sm leading-8 text-[#2B2623]/70 md:text-base">
                  To the soil, to the plants, to the wisdom of our forefathers.
                  A return to the things that have always mattered.
                </p>

                <Link
                  href={STORY_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-9 inline-flex items-center gap-5 border-b border-[#8C514B] pb-3 font-body text-[10px] uppercase tracking-[0.2em] text-[#2B2623] transition-colors hover:text-[#8C514B]"
                >
                  Read our story
                  <FiArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

              </Reveal>
            </div>
          </div>
        </div>

        {/* 03 — BRAND VALUES */}
        <div className="mt-24 md:mt-32">

          {/* Heading */}
          <div className="grid items-end gap-8 md:grid-cols-12 md:gap-12">

            <Reveal direction="left" className="md:col-span-7">
              <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#8C514B]">
                What we stand for
              </span>

              <h3 className="mt-5 font-heading text-4xl leading-tight md:text-6xl">
                Our roots.
                <span className="block pl-[12%] italic text-[#8C514B]">
                  Our promise.
                </span>
              </h3>
            </Reveal>

            <Reveal direction="right" delay={160} className="md:col-span-4 md:col-start-9">
              <p className="max-w-sm border-l border-[#C57E7A] py-1 pl-6 font-body text-sm leading-8 text-[#2B2623]/65">
                Every part of Nivartana carries a connection to the land,
                its people and their traditions.
              </p>
            </Reveal>
          </div>

          {/* Values — editorial columns */}
          <div className="mt-16 grid grid-cols-1 border-t border-[#45482D]/20 sm:grid-cols-2 lg:grid-cols-4">

            {brandValues.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal
                  key={value.title}
                  direction="up"
                  delay={index * 110}
                  className="h-full"
                >
                  <div className="group h-full border-b border-[#45482D]/20 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">

                    <div className="flex items-center justify-between">
                      <Icon
                        size={24}
                        strokeWidth={1.3}
                        className="text-[#8C514B] transition-transform duration-500 group-hover:-translate-y-1"
                      />

                      <span className="font-heading text-sm text-[#2B2623]/35">
                        0{index + 1}
                      </span>
                    </div>

                    <h4 className="mt-9 max-w-[220px] font-subheading text-2xl leading-snug text-[#2B2623]">
                      {value.title}
                    </h4>

                    <p className="mt-4 max-w-[240px] font-body text-sm leading-7 text-[#2B2623]/60">
                      {value.description}
                    </p>

                    <div className="mt-8 h-px w-8 bg-[#C57E7A] transition-all duration-500 group-hover:w-16" />

                  </div>
                </Reveal>
              );
            })}

          </div>
        </div>

        {/* 04 — CLOSING STATEMENT */}
        <div className="mt-20 border-t border-[#45482D]/20 pt-8 md:mt-28">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

            <Reveal direction="left">
              <p className="font-subheading text-2xl italic text-[#8C514B] md:text-3xl">
                A return to what matters.
              </p>
            </Reveal>

            <Reveal direction="right" delay={150}>
              <p className="font-body text-[9px] uppercase tracking-[0.28em] text-[#45482D]/55">
                From the roots of Sri Lanka
              </p>
            </Reveal>

          </div>
        </div>

      </div>
    </section>
  );
}
