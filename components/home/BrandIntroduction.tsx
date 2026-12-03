
import Link from "next/link";
import {
  FiUsers,
  FiPackage,
  FiFeather,
  FiHeart,
  FiArrowUpRight,
} from "react-icons/fi";

const designImage =
  "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/nivartana_design.png";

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

export default function BrandIntroduction() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F1EBD8] px-5 py-20 text-[#2B2623] md:px-10 md:py-28">

      {/* Faded brand artwork */}
      <div
        className="pointer-events-none absolute inset-0 z-[-1] opacity-[0.10]"
        style={{
          backgroundImage: `url('${designImage}')`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center 35%",
          backgroundSize: "min(85%, 1000px) auto",
        }}
      />

      <div className="pointer-events-none absolute inset-0 z-[-1] bg-[#F1EBD8]/65" />

      {/* Subtle editorial background lines */}
      <div className="pointer-events-none absolute left-0 top-[18%] h-px w-full bg-[#45482D]/[0.06]" />
      <div className="pointer-events-none absolute bottom-[20%] left-0 h-px w-full bg-[#45482D]/[0.06]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Greeting */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">

          {/* Left: Large greeting */}
          <div className="relative lg:col-span-6">

            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-[#C57E7A]" />
              <span className="text-xs uppercase tracking-[0.3em] text-[#8C514B]">
                A greeting from our home
              </span>
            </div>

            <h2 className="font-serif text-6xl leading-[0.95] tracking-tight md:text-8xl">
              Ayubo
              <span className="block italic text-[#8C514B]">
                howewa.
              </span>
            </h2>

            <p className="mt-7 font-serif text-3xl font-light text-[#8C514B] md:text-4xl">
              ආයුබොහෝ වේවා
            </p>

            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-16 bg-[#45482D]/35" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#45482D]/65">
                Sri Lanka · A wish for a long life
              </span>
            </div>

            {/* Decorative number */}
            <span className="pointer-events-none absolute -bottom-20 right-0 hidden font-serif text-[180px] leading-none text-[#45482D]/[0.035] lg:block">
              01
            </span>
          </div>

          {/* Right: Welcome message */}
          <div className="relative lg:col-span-6 lg:pl-10">

            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C57E7A]" />
              <span className="text-xs uppercase tracking-[0.28em] text-[#8C514B]">
                More than a greeting
              </span>
            </div>

            <p className="max-w-xl text-lg leading-9 text-[#2B2623]/75 md:text-xl md:leading-10">
              The greeting we have shared for generations, palms gently
              together, wishing each other{" "}
              <span className="font-serif italic text-[#8C514B]">
                a long life.
              </span>{" "}
              Whether you grew up with it or are hearing it for the first
              time, welcome home.
            </p>

            <div className="mt-10 flex items-center gap-5">
              <div className="h-px flex-1 bg-[#45482D]/20" />
              <span className="font-serif text-sm italic text-[#45482D]/60">
                Ayubowan
              </span>
            </div>
          </div>
        </div>

        {/* Meaning of the name */}
        <div className="relative mt-28 border-y border-[#45482D]/20 py-12 md:mt-36 md:py-16">

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">

            <div className="lg:col-span-4">
              <span className="text-xs uppercase tracking-[0.28em] text-[#8C514B]">
                The meaning of our name
              </span>

              <div className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
                Nivartana
                <span className="mt-2 block text-xl font-light italic text-[#8C514B] md:text-2xl">
                  Where the sun returns.
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base leading-8 text-[#2B2623]/70 md:text-lg md:leading-9">
                Nivartana is the Sinhala word for tropical, the place where
                the sun turns back. Like the sun, we return. To the soil,
                to the plants, to the wisdom of our forefathers.
              </p>

              <Link
                href="https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Story.dc.html"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-3 border-b border-[#8C514B] pb-2 text-sm tracking-wide text-[#2B2623] transition-colors hover:text-[#8C514B]"
              >
                Read our story
                <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </div>

          </div>
        </div>

        {/* Brand values */}
        <div className="mt-20 md:mt-24">

          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>
              <span className="text-xs uppercase tracking-[0.28em] text-[#8C514B]">
                What we stand for
              </span>

              <h3 className="mt-4 font-serif text-4xl text-[#2B2623] md:text-5xl">
                Our roots.
                <span className="ml-2 font-light italic text-[#8C514B]">
                  Our promise.
                </span>
              </h3>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#2B2623]/60">
              Every part of Nivartana carries a connection to the land,
              its people and their traditions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

            {brandValues.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group border-t border-[#45482D]/20 pt-7 transition-colors duration-300 hover:border-[#8C514B]"
                >
                  <div className="mb-7 flex items-center justify-between">

                    {/* Simple icon without circular border */}
                    <div className="flex h-10 items-center text-[#8C514B] transition-transform duration-300 group-hover:-translate-y-1">
                      <Icon size={25} strokeWidth={1.3} />
                    </div>

                    <span className="font-serif text-sm text-[#2B2623]/30">
                      0{index + 1}
                    </span>
                  </div>

                  <h4 className="font-serif text-xl text-[#2B2623]">
                    {value.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#2B2623]/60">
                    {value.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>

        {/* Closing brand statement */}
        <div className="mt-20 border-t border-[#45482D]/20 pt-8 md:mt-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <p className="font-serif text-xl italic text-[#8C514B] md:text-2xl">
              A return to what matters.
            </p>

            <p className="text-[10px] uppercase tracking-[0.25em] text-[#45482D]/55">
              From the roots of Sri Lanka
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
