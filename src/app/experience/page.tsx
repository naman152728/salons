"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Star, Camera, Shield, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const timeline = [
  { step: "01", title: "Discovery Call", desc: "We begin with an intimate conversation about your vision, outfit, wedding aesthetic, and preferences. This is where the magic starts.", icon: Heart },
  { step: "02", title: "Bridal Trial", desc: "A 2-hour personalized trial session at our studio. We test looks, colors, and products to ensure absolute confidence for your big day.", icon: Sparkles },
  { step: "03", title: "Skincare Prep", desc: "A curated pre-wedding skincare regimen designed to ensure your skin is glowing and ready for flawless makeup application.", icon: Shield },
  { step: "04", title: "The Wedding Day", desc: "The Shayra Makeups experience — calm, luxurious, and meticulously crafted. Our team arrives early, creating a serene beauty sanctuary just for you.", icon: Star },
  { step: "05", title: "Touch-up Support", desc: "We stay through your ceremony and reception, ensuring every photograph captures you at your absolute best. Continuous support, always.", icon: Camera },
  { step: "06", title: "Forever Beautiful", desc: "Your personal touch-up kit ensures you can maintain your look throughout the celebrations. The Shayra glow never fades.", icon: Clock },
];

const promises = [
  "Only premium international products (Charlotte Tilbury, MAC, Dior)",
  "Dedicated artist for your entire wedding — no rushing between brides",
  "Trial session included in every bridal package",
  "On-time arrival, always — we respect your schedule",
  "Emergency styling and touch-up support throughout the day",
  "Calm, luxurious experience — no stress, only beauty",
];

export default function ExperiencePage() {
  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-5" style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-label justify-center"><span className="hidden" />The Journey</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ fontFamily: "var(--font-heading)" }}>
            The Bridal <span className="text-gradient-gold italic">Experience</span>
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.8 }} className="divider-gold-center mt-4" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-cream/50 mt-6 max-w-2xl mx-auto text-sm">
            From the first consultation to the last photograph, every detail is orchestrated with love, care, and intention.
          </motion.p>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/30 via-gold/10 to-transparent md:-translate-x-px" />
            
            {timeline.map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.1}>
                <div className={`relative flex items-start gap-8 mb-16 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  {/* Content */}
                  <div className={`flex-1 pl-20 md:pl-0 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                    <p className="text-gold text-xs tracking-[0.3em] uppercase mb-2">{item.step}</p>
                    <h3 className="text-2xl text-champagne mb-3" style={{ fontFamily: "var(--font-heading)" }}>{item.title}</h3>
                    <p className="text-cream/40 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                  {/* Node */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 rounded-full glass flex items-center justify-center border border-gold/20">
                    <item.icon size={20} className="text-gold" />
                  </div>
                  {/* Spacer for the other side */}
                  <div className="hidden md:block flex-1" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="section-padding bg-surface/50">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal className="text-center mb-14">
            <p className="section-label justify-center"><span className="hidden" />Our Promise</p>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>The Shayra <span className="text-gradient-gold italic">Promise</span></h2>
            <div className="divider-gold-center mt-4" />
          </ScrollReveal>
          <div className="glass rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {promises.map((p, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <div className="flex items-start gap-3">
                    <Sparkles size={14} className="text-gold mt-1 shrink-0" />
                    <p className="text-cream/60 text-sm">{p}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10" style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>Ready to Begin <span className="text-gradient-gold italic">Your Journey?</span></h2>
            <div className="divider-gold-center mt-4" />
            <p className="text-cream/50 mt-6 max-w-lg mx-auto text-sm mb-8">Your wedding day deserves the extraordinary. Let&apos;s create something beautiful together.</p>
            <Link href="/contact" className="btn-primary gold-glow-strong"><span className="flex items-center gap-2">Book Your Consultation<ArrowRight size={14} /></span></Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
