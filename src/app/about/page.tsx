"use client";

import { motion } from "framer-motion";
import {
  Award,
  Heart,
  Sparkles,
  Users,
  Globe,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const stats = [
  { value: "500+", label: "Brides Transformed" },
  { value: "8+", label: "Years of Artistry" },
  { value: "50+", label: "Destination Weddings" },
  { value: "100%", label: "Love & Satisfaction" },
];

const artistImage = "https://www.riyavashist.com/wp-content/uploads/2024/02/riya-vashist-jpg.webp";

const studentGallery = [
  "https://www.riyavashist.com/wp-content/uploads/2023/09/student-gall-980x384.jpg",
  "https://www.riyavashist.com/wp-content/uploads/2023/09/Makeup-Course-480x430.webp",
  "https://www.riyavashist.com/wp-content/uploads/2023/09/Makeup-Course.webp",
];

const values = [
  {
    icon: Heart,
    title: "Empathy First",
    description:
      "We understand that your wedding day is deeply personal. Every interaction is handled with care, warmth, and genuine love for what we do.",
  },
  {
    icon: Sparkles,
    title: "Relentless Perfection",
    description:
      "We don't settle. Every stroke, every blend, every detail is meticulously crafted until it reaches absolute perfection.",
  },
  {
    icon: Users,
    title: "Bespoke Approach",
    description:
      "No templates. No one-size-fits-all. Each look is uniquely designed around your features, outfit, and personal style.",
  },
  {
    icon: Globe,
    title: "World-Class Standards",
    description:
      "Trained in international techniques, using only the world's most premium products. Hollywood-level artistry for your wedding.",
  },
];

const pressFeatures = [
  "Vogue India",
  "WeddingSutra",
  "ShaadiSaga",
  "Brides Today",
  "Harper's Bazaar",
  "Elle India",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-background to-background" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-5"
          style={{
            background:
              "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="section-label justify-center"
          >
            <span className="hidden" />
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{ fontFamily: "var(--font-heading)" }}
          >
            The Art of{" "}
            <span className="text-gradient-gold italic">Being Beautiful</span>
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="divider-gold-center mt-4"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-cream/50 mt-6 max-w-2xl mx-auto text-sm leading-relaxed"
          >
            Shayra Makeups was born from a single belief: every bride
            deserves to feel like the most beautiful version of herself. Founded
            by a passionate artist with a vision for cinematic bridal beauty,
            Shayra has grown into one of Delhi&apos;s most sought-after bridal
            makeup studios.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-gold/5 bg-surface/30">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1} className="text-center">
                <p
                  className="text-3xl md:text-4xl text-gradient-gold mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {stat.value}
                </p>
                <p className="text-cream/40 text-xs tracking-widest uppercase">
                  {stat.label}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* The Artist */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-gold/10">
                <img
                  src={artistImage}
                  alt="Shayra - Lead Makeup Artist"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-3 -right-3 w-full h-full rounded-3xl border border-gold/5 -z-10" />
            </ScrollReveal>

            <div>
              <ScrollReveal>
                <p className="section-label">Meet the Artist</p>
                <h2 style={{ fontFamily: "var(--font-heading)" }}>
                  A Passion for{" "}
                  <span className="text-gradient-gold italic">
                    Bridal Beauty
                  </span>
                </h2>
                <div className="divider-gold mt-4" />
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className="text-cream/50 text-sm leading-relaxed mt-6">
                  With over 8 years of experience in luxury bridal makeup, Shayra
                  has transformed hundreds of brides across Delhi and
                  international destinations. Trained in advanced airbrush
                  techniques and editorial styling, she brings a cinematic
                  sensibility to every bridal look.
                </p>
                <p className="text-cream/50 text-sm leading-relaxed mt-4">
                  Her philosophy is simple: enhance, never mask. Every look she
                  creates celebrates the bride&apos;s natural beauty while
                  elevating it to its most radiant form. Using only premium
                  international products, Shayra ensures every bride looks and
                  feels extraordinary.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.3} className="mt-8 flex flex-wrap gap-3">
                {[
                  "Certified Airbrush Artist",
                  "International Training",
                  "500+ Weddings",
                  "Celebrity Clientele",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-gold/60 border border-gold/15 rounded-full px-4 py-1.5"
                  >
                    {tag}
                  </span>
                ))}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Student Gallery */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <p className="section-label justify-center">
              <span className="hidden" />
              Training
            </p>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>
              Our Makeup{" "}
              <span className="text-gradient-gold italic">Academy</span>
            </h2>
            <div className="divider-gold-center mt-4" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {studentGallery.map((src, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="aspect-video rounded-2xl overflow-hidden border border-gold/10 group">
                  <img
                    src={src}
                    alt="Makeup academy students"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="section-padding bg-surface/50">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <p className="section-label justify-center">
              <span className="hidden" />
              Our Values
            </p>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>
              The Shayra{" "}
              <span className="text-gradient-gold italic">Philosophy</span>
            </h2>
            <div className="divider-gold-center mt-4" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <div className="glass rounded-2xl p-8 group hover:border-gold/20 transition-all duration-500">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                    <value.icon size={22} className="text-gold" />
                  </div>
                  <h3
                    className="text-xl text-champagne mb-3"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 400,
                    }}
                  >
                    {value.title}
                  </h3>
                  <p className="text-cream/40 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Press */}
      <section id="press" className="py-16 border-t border-gold/5">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <ScrollReveal>
            <p className="text-gold/50 text-xs tracking-[0.3em] uppercase mb-8">
              As Featured In
            </p>
          </ScrollReveal>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {pressFeatures.map((pub, i) => (
              <ScrollReveal key={pub} delay={i * 0.08}>
                <span
                  className="text-champagne/15 hover:text-champagne/40 transition-colors duration-500 text-xl tracking-wider cursor-default"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 300,
                    fontStyle: "italic",
                  }}
                >
                  {pub}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <Award size={28} className="text-gold mx-auto mb-6 animate-float" />
            <h2 style={{ fontFamily: "var(--font-heading)" }}>
              Ready to Experience{" "}
              <span className="text-gradient-gold italic">Shayra?</span>
            </h2>
            <div className="divider-gold-center mt-4" />
            <p className="text-cream/50 mt-6 max-w-lg mx-auto text-sm leading-relaxed mb-8">
              Let&apos;s begin crafting your perfect bridal look. Book your complimentary
              consultation today.
            </p>
            <a href="/contact" className="btn-primary gold-glow-strong">
              <span>Book Your Consultation</span>
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
