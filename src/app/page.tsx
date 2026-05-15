"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Sparkles,
  Crown,
  Palette,
  Heart,
  Star,
  Camera,
  Gem,
  Clock,
  ArrowRight,
  ChevronDown,
  Plane,
} from "lucide-react";
import Link from "next/link";
import HeroCanvas from "@/components/HeroCanvas";
import ScrollReveal from "@/components/ScrollReveal";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

/* ═══════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════ */

const services = [
  {
    icon: Crown,
    title: "Bridal Makeup",
    description:
      "Best bridal makeup in Delhi for your special day. Full-coverage luxury look with long-lasting, camera-ready perfection.",
    price: "Starting ₹45,000",
    image: "https://riyavashist.com/wp-content/uploads/2023/09/Bridal-Makeup-480x430.webp",
  },
  {
    icon: Sparkles,
    title: "HD & Airbrush Makeup",
    description:
      "Flawless, weightless finish using professional airbrush technique. HD-ready coverage that lasts 18+ hours.",
    price: "Starting ₹55,000",
    image: "https://riyavashist.com/wp-content/uploads/2023/09/Celebrities-Makeup--480x430.webp",
  },
  {
    icon: Palette,
    title: "Party & Reception Makeup",
    description:
      "Bold, glamorous looks for your celebration nights. Smoky eyes, dramatic lips, and show-stopping beauty.",
    price: "Starting ₹25,000",
    image: "https://riyavashist.com/wp-content/uploads/2023/09/Fashion-shows-480x430.webp",
  },
  {
    icon: Heart,
    title: "Engagement Look",
    description:
      "Soft, romantic elegance for your intimate engagement ceremony. Natural beauty elevated to perfection.",
    price: "Starting ₹20,000",
    image: "https://www.riyavashist.com/wp-content/uploads/2023/09/Beauty-Pageants--480x430.webp",
  },
  {
    icon: Gem,
    title: "Complete Bridal Package",
    description:
      "All events covered — Mehendi, Haldi, Sangeet, Wedding, Reception. One artist, one vision, total harmony.",
    price: "Starting ₹1,50,000",
    image: "https://www.riyavashist.com/wp-content/uploads/2023/09/Corporate-Events-480x430.webp",
  },
  {
    icon: Plane,
    title: "Destination Wedding",
    description:
      "We travel to your dream destination. From Delhi to palaces and beaches — luxury beauty anywhere in India.",
    price: "Custom Quote",
    image: "https://www.riyavashist.com/wp-content/uploads/2023/09/Destination-Weddings-480x430.webp",
  },
  {
    icon: Star,
    title: "Brow Shaping & Eye Design",
    description:
      "Perfect your look with expert brow shaping, eyelash enhancements, and detailed eye makeup artistry.",
    price: "Starting ₹8,000",
    image: "https://riyavashist.com/wp-content/uploads/2023/09/Prosthetic-FX-lab-480x430.webp",
  },
  {
    icon: Gem,
    title: "Photography Makeup",
    description:
      "Specialized makeup for photoshoots and fashion shows. Perfect for magazine covers, portfolios, and editorial looks.",
    price: "Starting ₹15,000",
    image: "https://riyavashist.com/wp-content/uploads/2023/09/Films-Web-series--480x430.webp",
  },
];

const testimonials = [
  {
    name: "Priya Mehta",
    role: "Bride, Dec 2025 · Delhi",
    text: "Shayra transformed me into the bride I had always dreamed of. The airbrush work was absolutely flawless — 14 hours later and my makeup still looked freshly done. Pure magic.",
    rating: 5,
  },
  {
    name: "Ananya Sharma",
    role: "Bride, Nov 2025 · Delhi",
    text: "From the first trial to the wedding day, Shayra understood my vision perfectly. She created a look that was elegant yet powerful. Every photograph is a work of art.",
    rating: 5,
  },
  {
    name: "Kavya Reddy",
    role: "Bride, Jan 2026 · Delhi NCR",
    text: "I wanted something different — modern yet traditional. Shayra nailed it. The attention to detail, the premium products, the calming energy. Worth every penny.",
    rating: 5,
  },
];

const brands = [
  "Charlotte Tilbury",
  "Dior Beauty",
  "MAC Cosmetics",
  "Huda Beauty",
  "NARS",
  "Bobbi Brown",
  "Estée Lauder",
  "Pat McGrath",
];

const portfolioImages = [
  "https://www.riyavashist.com/wp-content/uploads/2023/09/Bridal-Makeup.webp",
  "https://www.riyavashist.com/wp-content/uploads/2023/09/Fashion-shows.webp",
  "https://www.riyavashist.com/wp-content/uploads/2023/09/Celebrities-Makeup-.webp",
  "https://www.riyavashist.com/wp-content/uploads/2023/09/Destination-Weddings.webp",
  "https://riyavashist.com/wp-content/uploads/2023/09/Films-Web-series-.webp",
];

const mediaLogos = [
  "https://riyavashist.com/wp-content/uploads/2023/08/ndtv-logo.webp",
  "https://riyavashist.com/wp-content/uploads/2023/08/republic-logo.webp",
  "https://www.riyavashist.com/wp-content/uploads/2023/08/the-asian.webp",
  "https://www.riyavashist.com/wp-content/uploads/2023/07/time-india.jpg",
  "https://riyavashist.com/wp-content/uploads/2023/08/hindustan-logo.webp",
];

const experienceSteps = [
  {
    step: "01",
    title: "Discovery Call",
    description:
      "We begin with an intimate conversation about your vision, outfit, and wedding aesthetic.",
  },
  {
    step: "02",
    title: "Bridal Trial",
    description:
      "A personalized trial session to perfect your look, test products, and ensure absolute confidence.",
  },
  {
    step: "03",
    title: "Wedding Day",
    description:
      "The Shayra Makeups experience — calm, luxurious, and meticulously crafted. You glow, we handle the rest.",
  },
  {
    step: "04",
    title: "Forever Beautiful",
    description:
      "Touch-up support throughout your event. Every photograph, every moment, flawlessly beautiful.",
  },
];

/* ═══════════════════════════════════════════════
   HOMEPAGE
   ═══════════════════════════════════════════════ */

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      {/* ═══════════════════════════════════════
          SECTION 1 — HERO
          ═══════════════════════════════════════ */}
      <section
        ref={heroRef}
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Canvas particles */}
        <HeroCanvas />

        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background z-[2]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 z-[2]" />

        {/* Hero content */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        >
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-gold text-xs tracking-[0.4em] uppercase mb-6 font-medium"
          >
            ✦ Best Bridal Makeup in Delhi ✦
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6"
            style={{ fontFamily: "var(--font-heading)", fontWeight: 300 }}
          >
            <span className="block text-champagne">Shayra Makeups</span>
            <span className="block text-gradient-gold mt-2">
              Your Dream Bridal
            </span>
            <span className="block text-champagne mt-2 italic">
              Look Awaits
            </span>
          </motion.h1>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="divider-gold-center"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="text-cream/60 text-lg md:text-xl max-w-2xl mx-auto mt-6 font-light"
          >
            Best makeup artist in Delhi with 5.0 rating and 88+ happy clients.
            Expert bridal makeup, HD makeup, airbrush, and destination wedding
            services for your special day.
          </motion.p>

          {/* Rating Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            className="flex items-center justify-center gap-2 mt-4 mb-8"
          >
            <div className="flex items-center gap-1 px-4 py-2 rounded-full bg-gold/10 border border-gold/20">
              <Star size={16} className="text-gold fill-gold" />
              <span className="text-champagne font-medium text-sm">5.0</span>
            </div>
            <span className="text-cream/40 text-sm">•</span>
            <span className="text-cream/50 text-sm">88+ Reviews</span>
            <span className="text-cream/40 text-sm">•</span>
            <span className="text-gold text-sm">Google Rated</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/contact" className="btn-primary gold-glow">
              <span className="flex items-center gap-2">
                Book Your Bridal Look
                <ArrowRight size={16} />
              </span>
            </Link>
            <Link href="/lookbook" className="btn-outline">
              View Lookbook
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-gold/40 text-[10px] tracking-[0.3em] uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown size={16} className="text-gold/40" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 2 — FEATURED BRIDES
          ═══════════════════════════════════════ */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <p className="section-label">Portfolio</p>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>
              Our <span className="text-gradient-gold italic">Brides</span>
            </h2>
            <p className="text-cream/50 mt-4 max-w-lg text-sm">
              Every bride is unique. Every look is a masterpiece. Explore the
              timeless transformations crafted with love and artistry.
            </p>
          </ScrollReveal>

          {/* Horizontal Scroll Gallery */}
          <div className="mt-14 -mx-6 px-6 overflow-x-auto scrollbar-hide">
            <div className="flex gap-6 w-max pb-4">
              {portfolioImages.map((src, i) => (
                <ScrollReveal
                  key={i}
                  delay={i * 0.1}
                  direction="right"
                  className="flex-shrink-0"
                >
                  <div className="relative w-72 md:w-80 aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer">
                    <img
                      src={src}
                      alt={`Bridal look ${i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                      <div>
                        <p
                          className="text-champagne text-lg"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          Bridal Look {i + 1}
                        </p>
                        <p className="text-cream/50 text-xs mt-1">
                          Luxury Bridal · 2025
                        </p>
                      </div>
                    </div>
                    <div className="absolute inset-0 rounded-2xl border border-gold/0 group-hover:border-gold/20 transition-colors duration-500" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal delay={0.3} className="mt-10 text-center">
            <Link
              href="/lookbook"
              className="btn-outline inline-flex items-center gap-2"
            >
              View Full Lookbook
              <ArrowRight size={14} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 3 — SIGNATURE SERVICES
          ═══════════════════════════════════════ */}
      <section className="section-padding relative bg-surface/50">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <p className="section-label justify-center">
              <span className="hidden" />
              Services
            </p>
            <h2
              className="mt-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Signature{" "}
              <span className="text-gradient-gold italic">Experiences</span>
            </h2>
            <div className="divider-gold-center mt-4" />
            <p className="text-cream/50 mt-4 max-w-2xl mx-auto text-sm">
              Each service is a curated luxury experience — from consultation to
              the final touch. Only premium products. Only perfection.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>

          <ScrollReveal delay={0.3} className="mt-12 text-center">
            <Link
              href="/services"
              className="btn-primary inline-flex items-center gap-2"
            >
              <span className="flex items-center gap-2">
                Explore All Services
                <ArrowRight size={14} />
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 4 — THE BRIDAL EXPERIENCE
          ═══════════════════════════════════════ */}
      <section className="section-padding relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <div>
              <ScrollReveal>
                <p className="section-label">The Journey</p>
                <h2 style={{ fontFamily: "var(--font-heading)" }}>
                  Your Bridal{" "}
                  <span className="text-gradient-gold italic">Experience</span>
                </h2>
                <div className="divider-gold mt-4" />
                <p className="text-cream/50 mt-6 text-sm leading-relaxed max-w-md">
                  From the moment you reach out to the last photograph taken,
                  every detail is orchestrated with care and intention.
                </p>
              </ScrollReveal>

              {/* Timeline */}
              <div className="mt-12 space-y-8">
                {experienceSteps.map((step, i) => (
                  <ScrollReveal key={step.step} delay={i * 0.15}>
                    <div className="flex gap-6 group">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold text-xs font-medium group-hover:bg-gold/10 group-hover:border-gold/50 transition-all duration-300">
                          {step.step}
                        </div>
                        {i < experienceSteps.length - 1 && (
                          <div className="w-px flex-1 bg-gradient-to-b from-gold/20 to-transparent mt-2" />
                        )}
                      </div>
                      <div className="pb-8">
                        <h4
                          className="text-champagne text-lg mb-2 group-hover:text-gradient-gold transition-all duration-300"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {step.title}
                        </h4>
                        <p className="text-cream/40 text-sm leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Right: Visual */}
            <ScrollReveal direction="right" className="hidden lg:block">
              <div className="relative">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-gold/10">
                  <div className="w-full h-full bg-gradient-to-br from-surface-2 via-surface to-brown flex items-center justify-center">
                    <div className="text-center">
                      <Camera
                        size={48}
                        className="text-gold/20 mx-auto mb-4"
                      />
                      <p className="text-gold/20 text-xs tracking-widest uppercase">
                        Bridal Experience
                      </p>
                    </div>
                  </div>
                </div>
                {/* Decorative frame */}
                <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl border border-gold/10 -z-10" />
                <div className="absolute -bottom-4 -left-4 w-full h-full rounded-3xl border border-gold/5 -z-20" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 5 — PREMIUM PRODUCTS
          ═══════════════════════════════════════ */}
      <section className="py-16 md:py-20 relative bg-surface/30 border-y border-gold/5">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-12">
            <p className="text-gold/50 text-xs tracking-[0.3em] uppercase mb-3">
              Exclusively Using
            </p>
            <p
              className="text-champagne/30 text-xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              World&apos;s Finest Beauty Brands
            </p>
          </ScrollReveal>

          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {brands.map((brand, i) => (
              <ScrollReveal key={brand} delay={i * 0.08}>
                <span
                  className="text-champagne/15 hover:text-champagne/40 transition-colors duration-500 text-lg md:text-xl tracking-wider whitespace-nowrap cursor-default"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 300,
                  }}
                >
                  {brand}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Media Features */}
      <section className="py-12 border-y border-gold/5">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-8">
            <p className="text-gold/50 text-xs tracking-[0.3em] uppercase mb-3">
              As Seen In
            </p>
          </ScrollReveal>
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-6">
            {mediaLogos.map((logo, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <img
                  src={logo}
                  alt="Media feature"
                  className="h-8 md:h-10 opacity-40 hover:opacity-70 transition-opacity duration-500 object-contain grayscale"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 6 — BEFORE & AFTER
          ═══════════════════════════════════════ */}
      <section className="section-padding relative">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-14">
            <p className="section-label justify-center">
              <span className="hidden" />
              Transformations
            </p>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>
              The Shayra{" "}
              <span className="text-gradient-gold italic">Transformation</span>
            </h2>
            <div className="divider-gold-center mt-4" />
            <p className="text-cream/50 mt-4 max-w-lg mx-auto text-sm">
              Drag the slider to reveal the artistry. Every transformation is a
              story of beauty, confidence, and love.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <BeforeAfterSlider
              beforeSrc="https://riyavashist.com/wp-content/uploads/2023/08/nimi-164x300.webp"
              afterSrc="https://www.riyavashist.com/wp-content/uploads/2023/09/Bridal-Makeup.webp"
              beforeLabel="Natural"
              afterLabel="Bridal Glam"
            />
            <BeforeAfterSlider
              beforeSrc="https://www.riyavashist.com/wp-content/uploads/2023/08/rain-164x300.webp"
              afterSrc="https://www.riyavashist.com/wp-content/uploads/2023/09/Fashion-shows.webp"
              beforeLabel="Natural"
              afterLabel="Reception Look"
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 7 — TESTIMONIALS
          ═══════════════════════════════════════ */}
      <section className="section-padding relative bg-surface/50">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-14">
            <p className="section-label justify-center">
              <span className="hidden" />
              Love Notes
            </p>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>
              Words from Our{" "}
              <span className="text-gradient-gold italic">Brides</span>
            </h2>
            <div className="divider-gold-center mt-4" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 8 — AVAILABILITY
          ═══════════════════════════════════════ */}
      <section className="py-12 relative">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className="glass rounded-2xl p-8 md:p-12 border border-gold/10 gold-glow">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Clock size={16} className="text-gold" />
                <span className="text-gold text-xs tracking-[0.2em] uppercase font-medium">
                  Limited Availability
                </span>
              </div>
              <h3
                className="text-2xl md:text-3xl text-champagne mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Only <span className="text-gradient-gold">3 Wedding Dates</span>{" "}
                Left This Month
              </h3>
              <p className="text-cream/40 text-sm mb-6 max-w-md mx-auto">
                Shayra Makeups takes on a limited number of brides each month to ensure
                every client receives undivided attention and perfection.
              </p>
              <Link href="/contact" className="btn-primary gold-glow-strong">
                <span className="flex items-center gap-2">
                  Reserve Your Date
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 9 — CONSULTATION CTA
          ═══════════════════════════════════════ */}
      <section className="section-padding relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-surface/50 via-transparent to-surface/50" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <Star size={28} className="text-gold mx-auto mb-6 animate-float" />
            <h2
              className="mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Begin Your{" "}
              <span className="text-gradient-gold italic">Bridal Journey</span>
            </h2>
            <div className="divider-gold-center" />
            <p className="text-cream/50 mt-6 max-w-xl mx-auto text-sm leading-relaxed mb-10">
              Your wedding day deserves the extraordinary. Let&apos;s create a
              look as unique and beautiful as your love story. Schedule your
              complimentary consultation today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary gold-glow-strong">
                <span className="flex items-center gap-2">
                  Book Your Free Consultation
                  <ArrowRight size={16} />
                </span>
              </Link>
              <Link href="/experience" className="btn-outline">
                Learn About the Experience
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
