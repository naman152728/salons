"use client";

import { motion } from "framer-motion";
import { MapPin, Plane, Camera, Star, Palmtree, Mountain, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const destinations = [
  { name: "Udaipur", tagline: "Palace Royalty", desc: "Lake palaces, royal heritage, and regal beauty. Udaipur's majestic backdrop demands an equally stunning bride.", icon: Mountain },
  { name: "Jaipur", tagline: "Pink City Glamour", desc: "Fort weddings and Rajasthani grandeur. Bold colors, rich traditions, and cinematic bridal artistry.", icon: Star },
  { name: "Goa", tagline: "Beach Elegance", desc: "Sunset ceremonies and barefoot luxury. Dewy, natural looks that glow under golden hour light.", icon: Palmtree },
  { name: "Kerala", tagline: "Backwater Romance", desc: "Tropical paradise weddings surrounded by emerald waters. South Indian bridal beauty at its finest.", icon: Palmtree },
  { name: "Mussoorie", tagline: "Mountain Magic", desc: "Misty mountain ceremonies with a European charm. Cold-weather bridal looks that stay flawless.", icon: Mountain },
  { name: "International", tagline: "Worldwide Luxury", desc: "From Maldives to Tuscany, Dubai to Bali. We bring the Shayra Makeups experience to any corner of the world.", icon: Plane },
];

const includes = [
  "Dedicated artist & assistant travel",
  "On-site bridal trial at destination",
  "All event coverage (Mehendi to Reception)",
  "Travel & accommodation included",
  "Emergency touch-up support",
  "Pre-wedding shoot makeup",
  "Family & bridesmaid makeup available",
  "Premium products & tools transported",
];

export default function DestinationPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-5" style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-label justify-center"><span className="hidden" />Destinations</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ fontFamily: "var(--font-heading)" }}>
            Destination <span className="text-gradient-gold italic">Weddings</span>
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.8 }} className="divider-gold-center mt-4" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-cream/50 mt-6 max-w-2xl mx-auto text-sm">
            Your dream destination deserves a beauty artist who matches its grandeur. We bring the Shayra Makeups experience anywhere in the world.
          </motion.p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((d, i) => (
            <ScrollReveal key={d.name} delay={i * 0.1}>
              <div className="glass rounded-2xl overflow-hidden group hover:border-gold/30 transition-all duration-500 h-full">
                <div className="aspect-[16/10] relative" style={{ background: `linear-gradient(${135 + i * 20}deg, #3A2724, #1B1411, #241816)` }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <d.icon size={32} className="text-gold/20" />
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <div className="glass rounded-full px-3 py-1 flex items-center gap-1.5">
                      <MapPin size={10} className="text-gold" />
                      <span className="text-champagne/70 text-xs">{d.name}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gold text-xs tracking-[0.2em] uppercase mb-1">{d.tagline}</p>
                  <h3 className="text-xl text-champagne mb-3" style={{ fontFamily: "var(--font-heading)" }}>{d.name}</h3>
                  <p className="text-cream/40 text-sm leading-relaxed">{d.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* What's Included */}
      <section className="section-padding bg-surface/50">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-14">
            <p className="section-label justify-center"><span className="hidden" />Destination Package</p>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>What&apos;s <span className="text-gradient-gold italic">Included</span></h2>
            <div className="divider-gold-center mt-4" />
          </ScrollReveal>
          <ScrollReveal>
            <div className="glass rounded-2xl p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {includes.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Check size={14} className="text-gold shrink-0" />
                    <p className="text-cream/60 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10" style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <Plane size={28} className="text-gold mx-auto mb-6 animate-float" />
            <h2 style={{ fontFamily: "var(--font-heading)" }}>Planning a Destination <span className="text-gradient-gold italic">Wedding?</span></h2>
            <div className="divider-gold-center mt-4" />
            <p className="text-cream/50 mt-6 max-w-lg mx-auto text-sm mb-8">Let&apos;s create your dream look at your dream destination. Custom quotes within 24 hours.</p>
            <Link href="/contact" className="btn-primary gold-glow-strong"><span className="flex items-center gap-2">Get Destination Quote<ArrowRight size={14} /></span></Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
