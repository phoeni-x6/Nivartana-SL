
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiWind, FiSun, FiDroplet } from "react-icons/fi";

const artwork =
  "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/nivartana_design.png";

const doshas = [
  {
    name: "Vata",
    element: "Air & Space",
    description: "Movement, creativity and energy.",
    icon: FiWind,
    color: "#8C514B",
  },
  {
    name: "Pitta",
    element: "Fire & Water",
    description: "Transformation, focus and warmth.",
    icon: FiSun,
    color: "#A36A3E",
  },
  {
    name: "Kapha",
    element: "Earth & Water",
    description: "Stability, strength and nourishment.",
    icon: FiDroplet,
    color: "#626B45",
  },
];

export default function DoshaBalance() {
  return (
    <section className="relative overflow-hidden bg-[#FEF8DB] px-5 py-20 text-[#2B2623] md:px-10 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">

          {/* Left content */}
          <div className="relative z-10">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C57E7A]" />
              <span className="font-body text-[10px] font-medium uppercase tracking-[0.3em] text-[#8C514B]">
                Discover your nature
              </span>
            </div>

            <h2 className="max-w-xl font-heading text-4xl leading-[1.13] tracking-tight sm:text-5xl md:text-6xl">
              True longevity is found in{" "}
              <span className="italic text-[#8C514B]">
                balance.
              </span>
            </h2>

            <p className="mt-7 max-w-lg font-body text-sm leading-8 text-[#665D50] md:text-base">
              True longevity is when your mind, body and soul are in balance.
              Every one of us is born with our own balance of Vata, Pitta and
              Kapha. Discover yours in three quiet minutes.
            </p>

            {/* Dosha introduction */}
            <div className="mt-10 grid grid-cols-3 border-y border-[#2B2623]/15 py-6">
              {doshas.map((dosha, index) => {
                const Icon = dosha.icon;

                return (
                  <div
                    key={dosha.name}
                    className={`pr-3 ${
                      index !== 2
                        ? "border-r border-[#2B2623]/15"
                        : ""
                    } ${index !== 0 ? "pl-3 md:pl-5" : ""}`}
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.4}
                      style={{ color: dosha.color }}
                    />

                    <h3 className="mt-3 font-subheading text-xl md:text-2xl">
                      {dosha.name}
                    </h3>

                    <p className="mt-1 font-body text-[9px] uppercase tracking-[0.12em] text-[#8C514B] md:text-[10px]">
                      {dosha.element}
                    </p>

                    <p className="mt-2 hidden font-body text-xs leading-5 text-[#766B5D] sm:block">
                      {dosha.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/DoshaTest.dc.html"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-between gap-8 bg-[#542020] px-6 py-3 font-body text-[10px] font-medium uppercase tracking-[0.18em] text-[#FEF8DB] transition-colors duration-300 hover:bg-[#8C514B]"
              >
                Take the dosha test
                <FiArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/BodyType.dc.html"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-between gap-8 border border-[#2B2623]/25 px-6 py-3 font-body text-[10px] font-medium uppercase tracking-[0.18em] text-[#2B2623] transition-all duration-300 hover:border-[#C57E7A] hover:text-[#8C514B]"
              >
                Understand your nature
                <FiArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <p className="mt-5 font-body text-[10px] tracking-[0.12em] text-[#8B806D]">
              A little time for yourself. A deeper understanding of you.
            </p>
          </div>

          {/* Right artwork composition */}
          <div className="relative mx-auto w-full max-w-[570px]">
            <div className="relative min-h-[390px] overflow-hidden bg-[#F1EBD8] sm:min-h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#C57E7A]/15 via-transparent to-[#45482D]/10" />

              {/* Decorative linear details */}
              <div className="absolute left-7 top-7 z-10 h-12 w-12 border-l border-t border-[#8C514B]/50" />
              <div className="absolute bottom-7 right-7 z-10 h-12 w-12 border-b border-r border-[#8C514B]/50" />

              <Image
                src={artwork}
                alt="Nivartana botanical artwork representing natural balance and wellbeing"
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-5 mix-blend-multiply transition-transform duration-700 hover:scale-[1.025] sm:p-8"
              />

              {/* Artwork caption */}
              <div className="absolute bottom-0 left-0 z-10 bg-[#2B2623] px-5 py-4 text-[#FEF8DB] sm:px-7">
                <p className="font-body text-[9px] uppercase tracking-[0.25em] text-[#D49A91]">
                  The wisdom of Ayurveda
                </p>
                <p className="mt-1 font-subheading text-lg italic">
                  Your nature. Your balance.
                </p>
              </div>
            </div>

            {/* Side label */}
            <div className="absolute -right-2 top-8 hidden -rotate-90 origin-right sm:block">
              <span className="font-body text-[9px] uppercase tracking-[0.35em] text-[#8C514B]">
                Vata · Pitta · Kapha
              </span>
            </div>
          </div>
        </div>

        {/* Closing line */}
        <div className="mt-16 flex items-center gap-5 md:mt-20">
          <span className="h-px flex-1 bg-[#2B2623]/15" />
          <p className="font-subheading text-sm italic text-[#8C514B] md:text-base">
            Come home to your natural balance.
          </p>
          <span className="h-px flex-1 bg-[#2B2623]/15" />
        </div>
      </div>
    </section>
  );
}
