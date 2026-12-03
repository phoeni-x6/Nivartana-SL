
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
    icon: FiHeart,
    accent: "HERITAGE & CARE",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Natural herbal skincare and botanical ingredients",
    imagePosition: "center",
  },
  {
    number: "02",
    title: "For Him",
    description: "Daily rituals for strength, the traditional way.",
    icon: FiUser,
    accent: "STRENGTH & BALANCE",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Traditional Sri Lankan spices and herbs",
    imagePosition: "center",
  },
  {
    number: "03",
    title: "Morning",
    description: "Start the day the way our ancestors did.",
    icon: FiSun,
    accent: "A FRESH BEGINNING",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Fresh green leaves and natural ingredients",
    imagePosition: "center",
  },
  {
    number: "04",
    title: "Evening",
    description: "Slow down. Warm cup. Quiet evening.",
    icon: FiMoon,
    accent: "REST & RESTORE",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85",
    imageAlt: "A warm cup of herbal tea",
    imagePosition: "center",
  },
  {
    number: "05",
    title: "Gifts",
    description: "Take the real Sri Lanka home.",
    icon: FiGift,
    accent: "A LITTLE PIECE OF LANKA",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Natural botanical oils and gift inspiration",
    imagePosition: "center",
  },
];

const RITUALS_LINK =
  "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Rituals.dc.html";

export default function ShopByRitual() {
  return (
    <section className="relative overflow-hidden bg-[#F1EBD8] px-5 py-20 text-[#2B2623] md:px-10 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C57E7A]" />

              <span className="font-body text-[10px] font-medium uppercase tracking-[0.3em] text-[#8C514B]">
                Find your rhythm
              </span>
            </div>

            <h2 className="font-heading text-4xl leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
              Shop by{" "}
              <span className="italic text-[#8C514B]">ritual.</span>
            </h2>

            <p className="mt-5 max-w-lg font-body text-sm leading-7 text-[#665D50] md:text-base">
              Everyday traditions, thoughtfully brought into modern life.
              Find the ritual that feels right for you.
            </p>
          </div>

          <p className="max-w-[220px] border-l border-[#C57E7A]/60 pl-4 font-body text-xs leading-6 text-[#766B5D]">
            Rooted in tradition.
            <br />
            Made for the way you live today.
          </p>
        </div>

        {/* Ritual cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {rituals.map((ritual) => {
            const Icon = ritual.icon;

            return (
              <Link
                key={ritual.number}
                href={RITUALS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[410px] flex-col overflow-hidden border border-[#2B2623]/15 bg-[#FEF8DB] transition-all duration-500 hover:-translate-y-1 hover:border-[#C57E7A] hover:shadow-xl hover:shadow-[#2B2623]/10"
              >
                {/* Artwork */}
                <div className="relative h-[205px] shrink-0 overflow-hidden bg-[#E5DDC9]">
                  <div
                    role="img"
                    aria-label={ritual.imageAlt}
                    className="absolute inset-0 bg-cover transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url("${ritual.image}")`,
                      backgroundPosition: ritual.imagePosition,
                    }}
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B2623]/35 via-transparent to-[#2B2623]/10" />

                  {/* Image details */}
                  <div className="absolute inset-x-5 top-5 flex items-start justify-between">
                    <span className="font-body text-[10px] tracking-[0.2em] text-white drop-shadow-md">
                      {ritual.number}
                    </span>

                    <Icon
                      size={25}
                      strokeWidth={1.4}
                      className="text-white drop-shadow-md transition-transform duration-300 group-hover:-translate-y-1"
                    />
                  </div>

                  {/* Image bottom accent */}
                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#C57E7A] transition-all duration-500 group-hover:w-full" />
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <span className="font-body mb-3 text-[9px] font-medium tracking-[0.2em] text-[#9A796D]">
                    {ritual.accent}
                  </span>

                  <h3 className="font-subheading text-2xl text-[#2B2623] md:text-[27px]">
                    {ritual.title}
                  </h3>

                  <p className="mt-3 font-body text-xs leading-6 text-[#766B5D]">
                    {ritual.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-[#2B2623]/15 pt-4">
                    <span className="font-body text-[9px] font-medium uppercase tracking-[0.18em] text-[#8C514B]">
                      Explore ritual
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center border border-[#C57E7A]/50 text-[#8C514B] transition-all duration-300 group-hover:border-[#8C514B] group-hover:bg-[#8C514B] group-hover:text-[#FEF8DB]">
                      <FiArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom statement */}
        <div className="mt-12 flex items-center justify-center gap-4 md:mt-14">
          <span className="h-px flex-1 bg-[#2B2623]/15" />

          <p className="text-center font-subheading text-sm italic text-[#8C514B] md:text-base">
            A ritual for every part of your day.
          </p>

          <span className="h-px flex-1 bg-[#2B2623]/15" />
        </div>
      </div>
    </section>
  );
}
