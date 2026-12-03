
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const backgroundArtwork =
  "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/nivartana_design.png";

const heritageImage =
  "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/IMages/ayu5.jpeg";

const milestones = [
  {
    number: "01",
    period: "ANCIENT LANKA",
    title: "King Ravana",
    description: "The scholar king",
  },
  {
    number: "02",
    period: "4TH CENTURY CE",
    title: "King Buddhadasa",
    description: "Remembered as a physician and surgical pioneer",
  },
  {
    number: "03",
    period: "9TH CENTURY CE",
    title: "Mihintale",
    description: "Evidence of an ancient hospital",
  },
];

const heritageLink =
  "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Heritage.dc.html";

export default function HeritageSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#2B2623] px-5 py-20 text-[#FEF8DB] md:px-10 md:py-28">

      {/* Background artwork */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: `url("${backgroundArtwork}")`,
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 -z-10 bg-[#2B2623]/75" />

      {/* Fade from artwork into section */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#2B2623] via-[#2B2623]/85 to-[#2B2623]/45" />

      <div className="absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-[#2B2623] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-[#2B2623] to-transparent" />

      <div className="mx-auto max-w-7xl">

        {/* Heading and main content */}
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          {/* Left text */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C57E7A]" />
              <span className="font-body text-[10px] font-medium uppercase tracking-[0.3em] text-[#D49A91]">
                Hela Wedakama · Our Heritage · Ravana’s Lanka
              </span>
            </div>

            <h2 className="max-w-2xl font-heading text-4xl leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
              Long before Ayurveda had a name on this island, there was{" "}
              <span className="italic text-[#D49A91]">
                Hela Wedakama.
              </span>
            </h2>

            <p className="mt-7 max-w-xl font-body text-sm leading-8 text-[#E4D9C2] md:text-base">
              From the sage Pulasthi and King Ravana, the healer king of Lanka,
              to King Buddhadasa, our father of surgery, and the stone
              medicinal trough of Mihintale, evidence of an ancient hospital
              in Sri Lanka.
            </p>

            {/* Timeline */}
            <div className="mt-12 border-t border-[#FEF8DB]/20">
              {milestones.map((item) => (
                <div
                  key={item.number}
                  className="group grid grid-cols-[42px_1fr] gap-4 border-b border-[#FEF8DB]/20 py-5 transition-colors duration-300 hover:bg-[#FEF8DB]/5 sm:grid-cols-[50px_1fr]"
                >
                  <span className="pt-1 font-body text-xs tracking-[0.15em] text-[#D49A91]">
                    {item.number}
                  </span>

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <span className="font-body text-[9px] font-medium uppercase tracking-[0.2em] text-[#C57E7A]">
                        {item.period}
                      </span>

                      <h3 className="mt-1 font-subheading text-xl text-[#FEF8DB] sm:text-2xl">
                        {item.title}
                      </h3>
                    </div>

                    <p className="max-w-[210px] font-body text-xs leading-5 text-[#BEB19A] sm:text-right">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href={heritageLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex min-h-12 items-center gap-10 bg-[#C57E7A] px-6 py-3 font-body text-[10px] font-medium uppercase tracking-[0.18em] text-[#2B2623] transition-colors duration-300 hover:bg-[#FEF8DB]"
            >
              Discover Hela Wedakama

              <FiArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <p className="mt-4 font-body text-[10px] tracking-[0.15em] text-[#BEB19A]">
              The story of King Ravana
            </p>
          </div>

          {/* Right image composition */}
          <div className="relative mx-auto w-full max-w-[550px]">

            {/* Image frame */}
            <div className="relative aspect-[4/5] overflow-hidden border border-[#FEF8DB]/20">
              <Image
                src={heritageImage}
                alt="Ancient Sri Lankan heritage and traditional healing"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />

              {/* Image fade */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B2623]/80 via-transparent to-[#2B2623]/10" />

              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <span className="font-body text-[9px] uppercase tracking-[0.3em] text-[#D49A91]">
                  A legacy through time
                </span>

                <h3 className="mt-3 max-w-sm font-subheading text-3xl leading-tight text-[#FEF8DB] sm:text-4xl">
                  The wisdom of an ancient island.
                </h3>
              </div>
            </div>

            {/* Frame details */}
            <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full border border-[#C57E7A]/50" />

            <div className="absolute -left-4 top-10 hidden h-20 w-px bg-[#C57E7A] md:block" />
          </div>
        </div>

        {/* Closing statement */}
        <div className="mt-20 flex items-center gap-5">
          <span className="h-px flex-1 bg-[#FEF8DB]/20" />

          <p className="text-center font-subheading text-sm italic text-[#D49A91] md:text-base">
            An island. An inheritance. A living tradition.
          </p>

          <span className="h-px flex-1 bg-[#FEF8DB]/20" />
        </div>
      </div>
    </section>
  );
}
