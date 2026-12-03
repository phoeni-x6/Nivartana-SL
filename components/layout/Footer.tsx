
import Link from "next/link";
import {
  FiArrowUpRight,
  FiInstagram,
  FiFacebook,
  FiYoutube,
} from "react-icons/fi";

const footerGroups = [
  {
    title: "Work with us",
    links: [
      {
        label: "Become a B2B partner",
        description: "Cafés, hotels & wholesale",
        href: "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Main.dc.html#top",
      },
      {
        label: "Where to buy",
        href: "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/WhereToBuy.dc.html",
      },
    ],
  },
  {
    title: "Help",
    links: [
      {
        label: "Shipping & returns",
        href: "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Main.dc.html#top",
      },
      {
        label: "Contact / WhatsApp",
        href: "https://c99313b1-4c42-496a-b42a-490e0086a939.frame.claudeusercontent.com/appifact/Main.dc.html#top",
      },
    ],
  },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: FiInstagram,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/",
    icon: null,
    text: "TikTok",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: FiFacebook,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    icon: FiYoutube,
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#2B2623] text-[#FEF8DB]">

      {/* Subtle background artwork */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.07]"
        style={{
          backgroundImage:
            "url('https://okdasvnzxootmbzyicrq.supabase.co/storage/v1/object/public/Booking-Images/nivartana_design.png')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#2B2623]/80 to-[#2B2623]/95" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">

        {/* Main footer */}
        <div className="grid gap-14 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.5fr_1fr_0.85fr_0.85fr] lg:gap-12">

          {/* Brand */}
          <div>
            <Link href="/" className="group inline-block">
              <span className="font-serif text-3xl tracking-[0.18em] text-[#FEF8DB] transition-colors group-hover:text-[#D49A91]">
                NIVARTANA
              </span>

              <span className="mt-2 block text-[9px] uppercase tracking-[0.35em] text-[#D49A91]">
                Return to the Roots
              </span>
            </Link>

            <p className="mt-7 max-w-[260px] text-xs leading-7 text-[#BEB19A]">
              The wisdom of our ancestors, in every pack. Rooted in the
              heritage of Sri Lanka, shared with the world.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C57E7A]" />
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#D49A91]">
                Back to the Roots
              </span>
            </div>
          </div>

          {/* Work with us */}
          {footerGroups.slice(0, 1).map((group) => (
            <div key={group.title}>
              <h3 className="mb-7 text-[10px] font-medium uppercase tracking-[0.25em] text-[#D49A91]">
                {group.title}
              </h3>

              <ul className="space-y-6">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex flex-col"
                    >
                      <span className="flex items-center gap-2 font-serif text-lg text-[#FEF8DB] transition-colors group-hover:text-[#D49A91]">
                        {link.label}
                        <FiArrowUpRight
                          size={14}
                          className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                        />
                      </span>

                      {link.description && (
                        <span className="mt-1 text-[10px] text-[#9E927E]">
                          {link.description}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Help */}
          {footerGroups.slice(1).map((group) => (
            <div key={group.title}>
              <h3 className="mb-7 text-[10px] font-medium uppercase tracking-[0.25em] text-[#D49A91]">
                {group.title}
              </h3>

              <ul className="space-y-6">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-serif text-lg text-[#FEF8DB] transition-colors hover:text-[#D49A91]"
                    >
                      {link.label}
                      <FiArrowUpRight
                        size={14}
                        className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social */}
          <div>
            <h3 className="mb-7 text-[10px] font-medium uppercase tracking-[0.25em] text-[#D49A91]">
              Follow
            </h3>

            <ul className="space-y-5">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <li key={social.name}>
                    <Link
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="group inline-flex items-center gap-3 font-serif text-lg text-[#FEF8DB] transition-colors hover:text-[#D49A91]"
                    >
                      {Icon ? (
                        <Icon size={17} strokeWidth={1.5} />
                      ) : (
                        <span className="w-[17px] text-[11px] font-semibold">
                          T
                        </span>
                      )}

                      {social.name}

                      <FiArrowUpRight
                        size={13}
                        className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-[#FEF8DB]/15 py-7 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-[10px] tracking-[0.12em] text-[#BEB19A]">
              NIVARTANA (PVT) LTD
            </p>
            <p className="mt-1 text-[10px] text-[#8F8575]">
              Sri Lanka
            </p>
          </div>

          <p className="text-[9px] tracking-[0.1em] text-[#8F8575]">
            © {new Date().getFullYear()} Nivartana. All rights reserved.
          </p>

          <Link
            href="/"
            className="group flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#D49A91] transition-colors hover:text-[#FEF8DB]"
          >
            Return to the top
            <FiArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
