
import Link from "next/link";
import {
  FiHeart,
  FiUser,
  FiSun,
  FiMoon,
  FiGift,
  FiArrowUpRight,
} from "react-icons/fi";

const rituals = [
  {
    number: "01",
    title: "For Her",
    description: "Herbs Sri Lankan women have trusted for generations.",
    subtitle: "A heritage of care",
    icon: FiHeart,
    accent: "HERITAGE & CARE",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Natural herbal skincare and botanical ingredients",
    imagePosition: "center",
  },
  {
    number: "02",
    title: "For Him",
    description: "Daily rituals for strength, the traditional way.",
    subtitle: "Strength in tradition",
    icon: FiUser,
    accent: "STRENGTH & BALANCE",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Traditional Sri Lankan spices and herbs",
    imagePosition: "center",
  },
  {
    number: "03",
    title: "Morning",
    description: "Start the day the way our ancestors did.",
    subtitle: "A fresh beginning",
    icon: FiSun,
    accent: "A FRESH BEGINNING",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Fresh green leaves and natural ingredients",
    imagePosition: "center",
  },
  {
    number: "04",
    title: "Evening",
    description: "Slow down. Warm cup. Quiet evening.",
    subtitle: "Find your stillness",
    icon: FiMoon,
    accent: "REST & RESTORE",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "A warm cup of herbal tea",
    imagePosition: "center",
  },
  {
    number: "05",
    title: "Gifts",
    description: "Take the real Sri Lanka home.",
    subtitle: "A little piece of Lanka",
    icon: FiGift,
    accent: "THOUGHTFUL GIVING",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Natural botanical oils and gift inspiration",
    imagePosition: "center",
  },
];

const RITUALS_LINK =
  "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Rituals.dc.html";

function RitualCard({
  ritual,
}: {
  ritual: (typeof rituals)[number];
}) {
  const Icon = ritual.icon;

  return (
    <Link
      href={RITUALS_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex min-h-[460px] flex-col overflow-hidden border border-[#2B2623]/15 bg-[#2B2623] transition-all duration-500 hover:border-[#C57E7A]/80 sm:min-h-[520px] lg:min-h-[570px]"
    >
      {/* Full-height image */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          role="img"
          aria-label={ritual.imageAlt}
          className="absolute inset-0 bg-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          style={{
            backgroundImage: `url("${ritual.image}")`,
            backgroundPosition: ritual.imagePosition,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#2B2623]/95 via-[#2B2623]/20 to-[#2B2623]/25 transition-colors duration-500 group-hover:from-[#2B2623]/90" />
      </div>

      {/* Top information */}
      <div className="relative z-10 flex items-start justify-between p-6 md:p-7">
        <span className="font-body text-[10px] tracking-[0.3em] text-[#FEF8DB]/80">
          {ritual.number} / 05
        </span>

        <Icon
          size={22}
          strokeWidth={1.2}
          className="text-[#FEF8DB] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-[#C57E7A]"
        />
      </div>

      {/* Bottom content */}
      <div className="relative z-10 mt-auto p-6 md:p-7">
        <span className="mb-4 block h-px w-9 bg-[#C57E7A] transition-all duration-500 group-hover:w-16" />

        <p className="mb-3 font-body text-[9px] uppercase tracking-[0.25em] text-[#F1D5C8]">
          {ritual.accent}
        </p>

        <h3 className="font-heading text-4xl leading-none text-[#FEF8DB] transition-transform duration-500 group-hover:-translate-y-1 md:text-5xl">
          {ritual.title}
          <span className="text-[#C57E7A]">.</span>
        </h3>

        <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <div className="pt-4">
              <p className="font-subheading text-sm italic text-[#F1D5C8]">
                {ritual.subtitle}
              </p>

              <p className="mt-2 max-w-xs font-body text-xs leading-6 text-[#FEF8DB]/75">
                {ritual.description}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#FEF8DB]/25 pt-4">
          <span className="font-body text-[9px] uppercase tracking-[0.22em] text-[#FEF8DB]/80 transition-colors group-hover:text-[#C57E7A]">
            Explore ritual
          </span>

          <span className="flex h-9 w-9 items-center justify-center border border-[#FEF8DB]/40 text-[#FEF8DB] transition-all duration-300 group-hover:border-[#C57E7A] group-hover:bg-[#C57E7A] group-hover:text-[#2B2623]">
            <FiArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ShopByRitual() {
  return (
    <section className="relative overflow-hidden bg-[#F1EBD8] px-5 py-24 text-[#2B2623] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        {/* Section heading */}
        <div className="mb-12 grid gap-8 md:mb-16 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[#C57E7A]" />

              <span className="font-body text-[10px] font-medium uppercase tracking-[0.35em] text-[#8C514B]">
                Find your rhythm
              </span>
            </div>

            <h2 className="font-heading text-5xl leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              Life, lived
              <br />
              <span className="italic text-[#8C514B]">
                through ritual.
              </span>
            </h2>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <p className="font-body text-sm leading-8 text-[#665D50] md:text-base">
              Everyday traditions, thoughtfully brought into modern
              life. From the first light of morning to the quiet of
              evening, discover rituals inspired by the wisdom of Lanka.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C57E7A]" />
              <span className="font-subheading text-sm italic text-[#8C514B]">
                Rooted in tradition. Made for today.
              </span>
            </div>
          </div>
        </div>

        {/* Ritual showcase */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {rituals.map((ritual) => (
            <RitualCard key={ritual.number} ritual={ritual} />
          ))}
        </div>

        {/* Closing statement */}
        <div className="mt-16 grid gap-5 border-t border-[#2B2623]/20 pt-7 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="font-heading text-2xl italic leading-snug text-[#542020] md:text-3xl">
              A ritual for every part of your day.
            </p>
          </div>

          <div className="flex items-center gap-4 md:col-span-5 md:justify-end">
            <span className="h-px flex-1 bg-[#2B2623]/15 md:max-w-16" />

            <p className="font-body text-[9px] uppercase tracking-[0.25em] text-[#8C514B]">
              The Nivartana way of living
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
