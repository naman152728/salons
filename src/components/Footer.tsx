"use client";

import Link from "next/link";
import { Camera, Mail, Phone, MapPin, Heart } from "lucide-react";

const footerLinks = [
  {
    title: "Experience",
    links: [
      { label: "Bridal Makeup", href: "/services" },
      { label: "Lookbook", href: "/lookbook" },
      { label: "Destination Weddings", href: "/destination" },
      { label: "The Bridal Journey", href: "/experience" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About Shayra", href: "/about" },
      { label: "Our Philosophy", href: "/about#philosophy" },
      { label: "Press & Features", href: "/about#press" },
      { label: "Careers", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Book Consultation", href: "/contact" },
      { label: "Bridal Inquiry", href: "/contact" },
      { label: "FAQs", href: "/contact#faq" },
      { label: "Reviews", href: "/about#testimonials" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/10">
      {/* Gold accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span
                className="text-3xl"
                style={{ fontFamily: "var(--font-heading)", fontWeight: 300 }}
              >
                <span className="text-gradient-gold">Shayra</span>
                <span className="text-champagne/60 ml-2 text-lg tracking-[0.2em]">
                  MAKEUPS
                </span>
              </span>
            </Link>
            <p className="text-cream/50 text-sm leading-relaxed max-w-xs mb-6">
              Best makeup artist in Delhi for Bridal. Crafting beautiful bridal looks with premium products and expert artistry.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Camera, href: "#", label: "Instagram" },
                { icon: Mail, href: "mailto:shyramakeups@gmail.com", label: "Email" },
                { icon: Phone, href: "tel:+919053110505", label: "Phone" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold/60 hover:text-gold hover:border-gold/50 hover:bg-gold/5 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4
                className="text-xs tracking-[0.25em] uppercase text-gold mb-6 font-medium"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-cream/40 hover:text-champagne text-sm transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gold/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 text-cream/30 text-xs">
            <MapPin size={12} />
            <span>New Delhi • Delhi NCR • Destination Weddings Available</span>
          </div>
          <p className="text-cream/20 text-xs flex items-center gap-1.5">
            © {new Date().getFullYear()} Shayra Makeups. Crafted with
            <Heart size={10} className="text-rose" />
          </p>
        </div>
      </div>
    </footer>
  );
}
