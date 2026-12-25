import Link from "next/link";
import {
  ShoppingBasket,
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Harvest Batches", href: "/batches" },
  { name: "AI Assistant", href: "/ai-assistant" },
  { name: "About Us", href: "/about" },
];

const categories = [
  "Fresh Fruits",
  "Vegetables",
  "Rice & Grains",
  "Fresh Fish",
  "Honey & Dairy",
  "Spices",
];

export default function Footer() {
  return (
    <footer className="bg-[#264C00] text-white">
      {/* Main Footer */}
      <div className="page-container">
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-16">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-white text-[#719E03]">
                <ShoppingBasket size={23} strokeWidth={2.2} />
              </div>

              <div>
                <p className="text-[23px] font-extrabold leading-none tracking-tight">
                  Krishi<span className="text-[#A3BD56]">Haat</span>
                </p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-white/55">
                  Farm to Home
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">
              Connecting Bangladesh's farmers directly with homes through fresh
              seasonal harvests and a smarter pre-order experience.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "f", href: "https://facebook.com" },
                { label: "◎", href: "https://instagram.com" },
                { label: "in", href: "https://linkedin.com" },
              ].map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Social media"
                  className="flex size-9 items-center justify-center rounded-lg border border-white/15 text-sm font-bold text-white/70 transition-all hover:border-[#A3BD56] hover:bg-[#719E03] hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-base font-bold">Quick Links</h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-[#C5E58A]"
                  >
                    {link.name}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-5 text-base font-bold">Explore Categories</h3>

            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category}>
                  <span className="text-sm text-white/65 transition-colors hover:text-[#C5E58A]">
                    {category}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-base font-bold">Get in Touch</h3>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#A3BD56]" />
                <span className="text-sm leading-6 text-white/65">
                  Bangladesh
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-[#A3BD56]" />
                <a
                  href="mailto:info@krishihaat.com"
                  className="text-sm text-white/65 transition-colors hover:text-[#C5E58A]"
                >
                  info@krishihaat.com
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-[#A3BD56]" />
                <a
                  href="tel:+8801000000000"
                  className="text-sm text-white/65 transition-colors hover:text-[#C5E58A]"
                >
                  +880 1000-000000
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/15 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} KrishiHaat. All rights reserved.
          </p>

          <p className="text-xs text-white/50">
            Fresh Harvest. Fair Prices. Direct from Farmers.
          </p>
        </div>
      </div>
    </footer>
  );
}
