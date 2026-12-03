
import Link from "next/link";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiMail,
} from "react-icons/fi";

const DARK_ARTWORK =
  "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/nivartana_design_white.png";

const LIGHT_ARTWORK =
  "https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/nivartana_design.png";

const collections = [
  {
    number: "01",
    category: "Daily nourishment",
    title: "Morning Greens",
    subtitle: "The morning of our ancestors, made easy.",
    description:
      "A collection of traditional Sri Lankan greens and herbs, thoughtfully brought together for your everyday wellness rituals.",
    products:
      "Gotukola · Polpala · Heen bovitiya · Shatavari root · Brahmi (Lunuwila) · Welpenela",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=85",
    href: "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Kenda.dc.html",
  },
  {
    number: "02",
    category: "Plants & botanicals",
    title: "Superfoods & Herbal Teas",
    subtitle: "Our own superfoods, from Sri Lankan soil.",
    description:
      "Discover a thoughtful selection of plant-based superfoods, flowers and herbal tea blends.",
    products:
      "Moringa · Ashwagandha · Triphala · Hibiscus · Blue butterfly pea · Blue water lily · Golden Milk · Moon Milk",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=85",
    href: "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Superfoods.dc.html",
  },
  {
    number: "03",
    category: "Island heritage",
    title: "Heritage Spices",
    subtitle: "The spice that made Ceylon famous.",
    description:
      "A celebration of the island's spice heritage, beginning with the finest true Ceylon cinnamon.",
    products:
      "True Ceylon cinnamon · Alba grade · More spices from the island",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=85",
    href: "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Spices.dc.html",
  },
  {
    number: "04",
    category: "Tea rituals",
    title: "Adya Prana",
    subtitle: "The first breath. Seven teas, seven chakras.",
    description:
      "A collection inspired by the connection between tea, balance and the seven chakras.",
    products:
      "7 Chakra Teas · Seven-tea set · Terracotta tea cup",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=85",
    href: "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/AdyaPrana.dc.html",
  },
  {
    number: "05",
    category: "Natural fragrances",
    title: "Adya Kusuma",
    subtitle: "The scents of Lanka.",
    description:
      "Explore the natural scents of Sri Lanka through oils, botanical blends and traditional fragrances.",
    products:
      "Ceylon cinnamon leaf oil · Uyana · Sandeliya · Pini oil blends · Nisala · Aranya · Shiras roll-ons · Room sprays · Dummala · Kekuna resin smoke",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85",
    href: "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/AdyaKusuma.dc.html",
  },
  {
    number: "06",
    category: "Personal care",
    title: "Adya Sneha",
    subtitle: "Loving care, given to yourself.",
    description:
      "A collection of natural personal care essentials inspired by traditional herbal practices.",
    products:
      "Hair oil · Face serum · Body oil · Joint oil · Cleansing powder · Face and body scrub · Hair pack · Herbal tooth powder",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85",
    href: "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/AdyaSneha.dc.html",
  },
];

type Collection = (typeof collections)[number];

const adyaStyles = {
  "Adya Prana": {
    background: "#EDE2D1",
    text: "#2B2623",
    muted: "#62584D",
    accent: "#8C514B",
    border: "rgba(43,38,35,0.18)",
    artworkOpacity: 0.09,
  },
  "Adya Kusuma": {
    background: "#C57E7A",
    text: "#2B2623",
    muted: "#542020",
    accent: "#542020",
    border: "rgba(43,38,35,0.20)",
    artworkOpacity: 0.12,
  },
  "Adya Sneha": {
    background: "#F1C049",
    text: "#2B2623",
    muted: "#62502A",
    accent: "#542020",
    border: "rgba(43,38,35,0.20)",
    artworkOpacity: 0.10,
  },
  "Adya Rathna": {
    background: "#542020",
    text: "#FEF8DB",
    muted: "#E5D6A9",
    accent: "#E5D6A9",
    border: "rgba(254,248,219,0.25)",
    artworkOpacity: 0.12,
  },
};

type AdyaStyle = (typeof adyaStyles)[keyof typeof adyaStyles];

function CollectionCard({
  collection,
}: {
  collection: Collection;
}) {
  const isSuperfoods = collection.title === "Superfoods & Herbal Teas";

  return (
    <Link
      href={collection.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden"
      style={{
        backgroundColor: isSuperfoods ? "#BAD789" : "#F1EBD8",
      }}
    >
      <div className="relative aspect-[5/4] overflow-hidden">
        <img
          src={collection.image}
          alt={collection.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#2B2623]/50 via-transparent to-transparent" />

        <span className="absolute left-5 top-5 font-body text-xs tracking-[0.2em] text-[#FEF8DB]">
          {collection.number}
        </span>

        <span className="absolute bottom-5 left-5 font-body text-[10px] uppercase tracking-[0.25em] text-[#FEF8DB]">
          {collection.category}
        </span>

        <span className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center border border-[#FEF8DB]/60 text-[#FEF8DB] transition-all duration-300 group-hover:bg-[#FEF8DB] group-hover:text-[#2B2623]">
          <FiArrowUpRight size={18} />
        </span>
      </div>

      <div className="relative flex flex-1 flex-col overflow-hidden p-6 md:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 -right-8 h-44 w-44 bg-contain bg-no-repeat opacity-[0.045]"
          style={{
            backgroundImage: `url("${LIGHT_ARTWORK}")`,
            backgroundPosition: "right bottom",
          }}
        />

        <div className="relative flex flex-1 flex-col">
          <h3 className="font-heading text-2xl leading-tight text-[#2B2623] md:text-[28px]">
            {collection.title}
          </h3>

          <p className="mt-2 font-subheading text-base italic text-[#8C514B]">
            {collection.subtitle}
          </p>

          <p className="mt-4 font-body text-sm leading-7 text-[#62584D]">
            {collection.description}
          </p>

          <div className="mt-5 border-t border-[#2B2623]/15 pt-4">
            <p className="font-body text-xs leading-6 text-[#62584D]">
              {collection.products}
            </p>
          </div>

          <div className="mt-auto flex items-center gap-2 pt-6 font-body text-xs uppercase tracking-[0.18em] text-[#45482D]">
            <span>Step inside</span>
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}

function FeaturedCollection({
  collection,
}: {
  collection: Collection;
}) {
  return (
    <Link
      href={collection.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid h-full overflow-hidden bg-[#F1EBD8] md:grid-cols-2"
    >
      <div className="relative min-h-[300px] overflow-hidden md:min-h-[490px]">
        <img
          src={collection.image}
          alt={collection.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#2B2623]/30 to-transparent" />

        <div className="absolute left-6 top-6 font-body text-xs tracking-[0.2em] text-white">
          {collection.number}
        </div>

        <div className="absolute bottom-6 left-6 font-body text-[10px] uppercase tracking-[0.25em] text-white">
          {collection.category}
        </div>
      </div>

      <div className="relative flex flex-col justify-center overflow-hidden bg-[#45482D] p-8 text-[#FEF8DB] md:p-10 lg:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -right-12 h-64 w-64 bg-contain bg-no-repeat opacity-[0.09] md:h-80 md:w-80"
          style={{
            backgroundImage: `url("${DARK_ARTWORK}")`,
            backgroundPosition: "right bottom",
          }}
        />

        <div className="relative">
          <p className="mb-5 font-body text-[10px] uppercase tracking-[0.3em] text-[#D8C99D]">
            Begin with nature
          </p>

          <h3 className="font-heading text-4xl leading-tight md:text-5xl">
            Morning
            <br />
            <span className="italic text-[#E5D6A9]">Greens.</span>
          </h3>

          <p className="mt-5 font-subheading text-lg italic text-[#E5D6A9]">
            {collection.subtitle}
          </p>

          <p className="mt-6 max-w-md font-body text-sm leading-8 text-[#F1EBD8]/80">
            {collection.description}
          </p>

          <div className="mt-6 border-t border-[#FEF8DB]/20 pt-5">
            <p className="font-body text-xs leading-7 text-[#F1EBD8]/75">
              {collection.products}
            </p>
          </div>

          <div className="mt-9 flex items-center gap-3 font-body text-xs uppercase tracking-[0.2em]">
            <span>Discover the collection</span>
            <FiArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

function AdyaCard({
  collection,
  style,
}: {
  collection: Collection;
  style: AdyaStyle;
}) {
  const titleParts = collection.title.split(" ");

  const eyebrow =
    collection.title === "Adya Prana"
      ? "The art of mindful tea"
      : collection.title === "Adya Kusuma"
        ? "Botanical fragrances"
        : "Natural personal care";

  return (
    <Link
      href={collection.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex min-h-[560px] flex-col overflow-hidden"
      style={{
        backgroundColor: style.background,
        color: style.text,
      }}
    >
      {/* Collection photograph */}
      <div className="relative h-[190px] shrink-0 overflow-hidden">
        <img
          src={collection.image}
          alt={`${collection.title} collection`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#2B2623]/45 via-transparent to-transparent" />

        <span className="absolute left-6 top-5 font-body text-xs tracking-[0.2em] text-white">
          {collection.number}
        </span>

        <span className="absolute bottom-5 left-6 font-body text-[9px] uppercase tracking-[0.2em] text-white">
          {collection.category}
        </span>

        <span className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center border border-white/70 text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#2B2623]">
          <FiArrowUpRight size={18} />
        </span>
      </div>

      {/* Artwork watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 bg-contain bg-no-repeat transition-transform duration-700 group-hover:scale-110"
        style={{
          backgroundImage: `url("${LIGHT_ARTWORK}")`,
          backgroundPosition: "right bottom",
          opacity: style.artworkOpacity,
        }}
      />

      {/* Collection details */}
      <div className="relative flex flex-1 flex-col p-6 md:p-7">
        <p
          className="font-body text-[10px] uppercase tracking-[0.3em]"
          style={{ color: style.accent }}
        >
          {eyebrow}
        </p>

        <h3
          className="mt-4 font-heading text-4xl leading-tight md:text-[42px]"
          style={{ color: style.text }}
        >
          {titleParts[0]}
          <br />
          <span className="italic" style={{ color: style.accent }}>
            {titleParts[1]}.
          </span>
        </h3>

        <p
          className="mt-4 font-subheading text-base italic"
          style={{ color: style.accent }}
        >
          {collection.subtitle}
        </p>

        <p
          className="mt-4 font-body text-sm leading-7"
          style={{ color: style.muted }}
        >
          {collection.description}
        </p>

        <div
          className="mt-5 border-t pt-4"
          style={{ borderColor: style.border }}
        >
          <p
            className="font-body text-xs leading-6"
            style={{ color: style.muted }}
          >
            {collection.products}
          </p>
        </div>

        <div
          className="mt-auto flex items-center justify-between border-t pt-5 font-body text-[10px] uppercase tracking-[0.16em]"
          style={{
            borderColor: style.border,
            color: style.text,
          }}
        >
          <span>Discover collection</span>

          <FiArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}

function AdyaRathnaCard() {
  const style = adyaStyles["Adya Rathna"];

  return (
    <div
      className="group relative flex min-h-[560px] flex-col overflow-hidden"
      style={{
        backgroundColor: style.background,
        color: style.text,
      }}
    >
      {/* Rathna collection photograph */}
      <div className="relative h-[190px] shrink-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85"
          alt="Handcrafted jewellery and natural gemstones"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#2B2623]/45 via-transparent to-transparent" />

        <span className="absolute left-6 top-5 font-body text-xs tracking-[0.2em] text-white">
          07
        </span>

        <span className="absolute bottom-5 left-6 font-body text-[9px] uppercase tracking-[0.2em] text-white">
          Coming soon
        </span>
      </div>

      {/* Original artwork watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 bg-contain bg-no-repeat transition-transform duration-700 group-hover:scale-110"
        style={{
          backgroundImage: `url("${LIGHT_ARTWORK}")`,
          backgroundPosition: "right bottom",
          opacity: style.artworkOpacity,
        }}
      />

      <div className="relative flex flex-1 flex-col p-6 md:p-7">
        <p className="font-body text-[10px] uppercase tracking-[0.3em] text-[#D8B4A7]">
          Sri Lankan craftsmanship
        </p>

        <h3 className="mt-4 font-heading text-4xl leading-tight text-[#FEF8DB] md:text-[42px]">
          Adya
          <br />
          <span className="italic text-[#E5D6A9]">Rathna.</span>
        </h3>

        <p className="mt-4 font-subheading text-base italic text-[#E5D6A9]">
          The earth's earliest gifts.
        </p>

        <p className="mt-4 font-body text-sm leading-7 text-[#FEF8DB]/75">
          Handmade gems and accessories, inspired by the natural
          treasures and artistry of Sri Lanka.
        </p>

        <a
          href="mailto:info@nivartana.com?subject=Adya%20Rathna%20updates"
          className="relative mt-auto flex items-center justify-between border-t border-[#FEF8DB]/25 pt-5 font-body text-[10px] uppercase tracking-[0.16em] text-[#FEF8DB] transition-colors hover:text-[#E5D6A9]"
        >
          <span className="flex items-center gap-3">
            <FiMail size={16} />
            Let me know
          </span>
          <FiArrowUpRight size={18} />
        </a>
      </div>
    </div>
  );
}

export default function ShopByCollection() {
  const islandCollections = collections.slice(0, 3);
  const adyaCollections = collections.slice(3);

  return (
    <section className="relative isolate overflow-hidden bg-[#2B2623] py-24 md:py-32">
      {/* White artwork watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-[480px] w-[480px] bg-contain bg-no-repeat opacity-[0.055] md:-right-16 md:h-[600px] md:w-[600px]"
        style={{
          backgroundImage: `url("${DARK_ARTWORK}")`,
          backgroundPosition: "right top",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
        {/* Section heading */}
        <div className="mb-14 grid gap-8 md:mb-16 md:grid-cols-2 md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-12 bg-[#C57E7A]" />
              <p className="font-body text-xs uppercase tracking-[0.35em] text-[#C57E7A]">
                Explore Nivartana
              </p>
            </div>

            <h2 className="font-heading text-4xl leading-tight text-[#FEF8DB] md:text-6xl">
              Shop by
              <br />
              <span className="italic text-[#C57E7A]">
                collection.
              </span>
            </h2>
          </div>

          <div className="md:ml-auto md:max-w-md">
            <p className="font-body text-sm leading-8 text-[#D8CEB5] md:text-base">
              Seven collections, one island. Discover the plants,
              spices and traditions that bring the wisdom of Sri Lanka
              into everyday life.
            </p>
          </div>
        </div>

        {/* Sets & Bundles */}
        <Link
          href="https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Main.dc.html#collections"
          target="_blank"
          rel="noopener noreferrer"
          className="group mb-16 flex flex-col justify-between gap-6 border-y border-[#FEF8DB]/20 py-7 transition-colors duration-300 hover:border-[#C57E7A]/70 md:flex-row md:items-center"
        >
          <div>
            <p className="mb-2 font-body text-[10px] uppercase tracking-[0.3em] text-[#C57E7A]">
              Thoughtfully brought together
            </p>

            <h3 className="font-heading text-2xl text-[#FEF8DB] md:text-3xl">
              Sets & Bundles
            </h3>

            <p className="mt-2 font-body text-sm text-[#D8CEB5]">
              Discover collections made to be experienced together.
            </p>
          </div>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#FEF8DB]/40 text-[#FEF8DB] transition-all duration-300 group-hover:border-[#C57E7A] group-hover:bg-[#C57E7A]">
            <FiArrowUpRight size={20} />
          </span>
        </Link>

        {/* Island Collections */}
        <div className="mb-20">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#FEF8DB]/20 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 font-body text-[10px] uppercase tracking-[0.3em] text-[#C57E7A]">
                From the island
              </p>

              <h3 className="font-heading text-3xl text-[#FEF8DB] md:text-4xl">
                Our Island Collections
              </h3>
            </div>

            <p className="max-w-sm font-body text-sm leading-7 text-[#D8CEB5]">
              Traditional plants, nourishing botanicals and the
              spices that tell the story of Sri Lanka.
            </p>
          </div>

          <div className="mb-6">
            <FeaturedCollection collection={islandCollections[0]} />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {islandCollections.slice(1).map((collection) => (
              <CollectionCard
                key={collection.number}
                collection={collection}
              />
            ))}
          </div>
        </div>

        {/* Adya Collections */}
        <div>
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#FEF8DB]/20 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 font-body text-[10px] uppercase tracking-[0.3em] text-[#C57E7A]">
                A world within Nivartana
              </p>

              <h3 className="font-heading text-3xl text-[#FEF8DB] md:text-4xl">
                The Adya Collections
              </h3>
            </div>

            <p className="max-w-sm font-body text-sm leading-7 text-[#D8CEB5]">
              A collection of rituals for the senses, self-care and
              the natural treasures of our island.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <AdyaCard
              collection={adyaCollections[0]}
              style={adyaStyles["Adya Prana"]}
            />

            <AdyaCard
              collection={adyaCollections[1]}
              style={adyaStyles["Adya Kusuma"]}
            />

            <AdyaCard
              collection={adyaCollections[2]}
              style={adyaStyles["Adya Sneha"]}
            />

            <AdyaRathnaCard />
          </div>
        </div>

        {/* Closing line */}
        <div className="mt-20 border-t border-[#FEF8DB]/20 pt-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <p className="font-subheading text-xl italic text-[#D8CEB5] md:text-2xl">
              The wisdom of our ancestors, in every pack.
            </p>

            <p className="font-body text-[10px] uppercase tracking-[0.25em] text-[#C57E7A]">
              From the roots of Sri Lanka
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
