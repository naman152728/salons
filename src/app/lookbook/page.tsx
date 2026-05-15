"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const categories = ["All", "Bridal", "Reception", "Sangeet", "Destination", "Editorial"];

const gallery = [
  { id: 1, title: "Bridal Elegance", category: "Bridal", location: "Delhi", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Bridal-Makeup.webp" },
  { id: 2, title: "Reception Glam", category: "Reception", location: "Mumbai", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Fashion-shows.webp" },
  { id: 3, title: "Sangeet Night", category: "Sangeet", location: "Jaipur", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Celebrities-Makeup-.webp" },
  { id: 4, title: "Beach Destination", category: "Destination", location: "Goa", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Destination-Weddings.webp" },
  { id: 5, title: "Editorial Shoot", category: "Editorial", location: "Mumbai", year: "2025", src: "https://riyavashist.com/wp-content/uploads/2023/09/Films-Web-series-.webp" },
  { id: 6, title: "Bridal Romance", category: "Bridal", location: "Udaipur", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Bridal-Makeup-480x430.webp" },
  { id: 7, title: "Party Look", category: "Reception", location: "Delhi", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Corporate-Events.webp" },
  { id: 8, title: "Haldi Ceremony", category: "Sangeet", location: "Jaipur", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Makeup-Course.webp" },
  { id: 9, title: "Palace Wedding", category: "Destination", location: "Udaipur", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Destination-Weddings-480x430.webp" },
  { id: 10, title: "Fashion Week", category: "Editorial", location: "Mumbai", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Prosthetic-FX-lab.webp" },
  { id: 11, title: "Engagement Look", category: "Bridal", location: "Delhi", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Beauty-Pageants-.webp" },
  { id: 12, title: "Mehendi Glam", category: "Sangeet", location: "Goa", year: "2025", src: "https://www.riyavashist.com/wp-content/uploads/2023/09/Makeup-Course-480x430.webp" },
];

export default function LookbookPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredGallery = activeFilter === "All"
    ? gallery
    : gallery.filter(item => item.category === activeFilter);

  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-5" style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-label justify-center"><span className="hidden" />Portfolio</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }} style={{ fontFamily: "var(--font-heading)" }}>
            The <span className="text-gradient-gold italic">Lookbook</span>
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.8 }} className="divider-gold-center mt-4" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-cream/50 mt-6 max-w-2xl mx-auto text-sm">
            Every bride is unique. Every look is a masterpiece. Browse our portfolio of timeless bridal transformations.
          </motion.p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`text-xs tracking-[0.15em] uppercase px-5 py-2 rounded-full transition-all duration-300 ${activeFilter === cat ? "bg-gold text-bg font-medium" : "text-cream/40 border border-gold/15 hover:border-gold/30 hover:text-champagne"}`}
              >
                {cat}
              </button>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filteredGallery.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.05}>
                <div className={`relative rounded-2xl overflow-hidden group cursor-pointer break-inside-avoid ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-[4/5]" : "aspect-square"}`}>
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div>
                      <p className="text-champagne text-lg" style={{ fontFamily: "var(--font-heading)" }}>{item.title}</p>
                      <p className="text-cream/50 text-xs mt-1">{item.category} · {item.location} · {item.year}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-2xl border border-gold/0 group-hover:border-gold/20 transition-colors duration-500" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10" style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>Want to Be Part of Our <span className="text-gradient-gold italic">Lookbook?</span></h2>
            <div className="divider-gold-center mt-4" />
            <p className="text-cream/50 mt-6 max-w-lg mx-auto text-sm mb-8">Book your bridal session and let us create your timeless look.</p>
            <Link href="/contact" className="btn-primary gold-glow-strong"><span className="flex items-center gap-2">Book Consultation<ArrowRight size={14} /></span></Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
