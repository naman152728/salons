"use client";

import { motion } from "framer-motion";
import { Crown, Sparkles, Palette, Heart, Gem, Plane, Star, Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const allServices = [
  { icon: Crown, title: "Bridal Couture Makeup", description: "Bespoke, full-coverage luxury for your wedding day. HD-ready, 14+ hour wear.", price: "Starting ₹45,000", features: ["2-hour session", "Premium products", "Lash application", "Touch-up kit"] },
  { icon: Sparkles, title: "Airbrush Bridal Makeup", description: "Flawless, weightless airbrush finish. Gold standard for destination weddings.", price: "Starting ₹55,000", features: ["18+ hour wear", "Waterproof", "Outdoor-perfect", "4K camera ready"] },
  { icon: Palette, title: "Reception & Sangeet", description: "Bold, glamorous looks for celebration nights. Smoky eyes, dramatic lips.", price: "Starting ₹25,000", features: ["1.5-hour session", "Glam or subtle", "Hairstyling available", "Photo-ready"] },
  { icon: Heart, title: "Engagement Makeup", description: "Soft, romantic elegance for your engagement. Luminous, dewy finish.", price: "Starting ₹20,000", features: ["1-hour session", "Natural or glam", "Skincare prep", "Long-lasting"] },
  { icon: Gem, title: "Complete Bridal Package", description: "All events — Mehendi, Haldi, Sangeet, Wedding, Reception. One artist, total harmony.", price: "Starting ₹1,50,000", features: ["5 events", "One artist", "Trial included", "Family makeup"] },
  { icon: Plane, title: "Destination Wedding", description: "We travel anywhere. Udaipur palaces to Maldives beaches.", price: "Custom Quote", features: ["Worldwide", "Travel included", "On-site trials", "Full team"] },
];

const packages = [
  { name: "Elegant", price: "₹75,000", events: "2 Events", desc: "Perfect for intimate celebrations", features: ["Wedding day makeup", "One additional event", "Bridal trial", "Premium products", "Touch-up kit"], popular: false },
  { name: "Luxe", price: "₹1,50,000", events: "5 Events", desc: "The complete bridal experience", features: ["All events covered", "Bridal trial", "Airbrush technique", "Family makeup (2)", "Personal kit", "Day-of coordinator"], popular: true },
  { name: "Royal", price: "₹2,50,000+", events: "Unlimited", desc: "The ultimate destination experience", features: ["Unlimited events", "Full bridal team", "Destination travel", "Family makeup (5)", "Emergency styling", "Priority scheduling"], popular: false },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-5" style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-label justify-center"><span className="hidden" />Our Services</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }} style={{ fontFamily: "var(--font-heading)" }}>
            Luxury <span className="text-gradient-gold italic">Bridal Services</span>
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.8 }} className="divider-gold-center mt-4" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-cream/50 mt-6 max-w-2xl mx-auto text-sm">
            Each service is a curated experience. Only premium international products. Only perfection.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allServices.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.1}>
              <div className="glass rounded-2xl p-8 group hover:border-gold/30 transition-all duration-500 h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors"><s.icon size={22} className="text-gold" /></div>
                <h3 className="text-xl text-champagne mb-3" style={{ fontFamily: "var(--font-heading)", fontWeight: 400 }}>{s.title}</h3>
                <p className="text-cream/40 text-sm leading-relaxed mb-4">{s.description}</p>
                <ul className="space-y-2 mb-6 flex-1">{s.features.map(f => (<li key={f} className="flex items-center gap-2 text-cream/50 text-xs"><Check size={12} className="text-gold/60" />{f}</li>))}</ul>
                <p className="text-gold text-sm font-medium">{s.price}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="section-padding bg-surface/50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <p className="section-label justify-center"><span className="hidden" />Curated Packages</p>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>Bridal <span className="text-gradient-gold italic">Packages</span></h2>
            <div className="divider-gold-center mt-4" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((pkg, i) => (
              <ScrollReveal key={pkg.name} delay={i * 0.15}>
                <div className={`relative glass rounded-2xl p-8 h-full flex flex-col transition-all duration-500 ${pkg.popular ? "border-gold/30 gold-glow scale-[1.02]" : "hover:border-gold/20"}`}>
                  {pkg.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-bg text-[10px] tracking-widest uppercase font-bold px-4 py-1 rounded-full">Most Popular</div>}
                  <p className="text-cream/40 text-xs tracking-widest uppercase mb-2">{pkg.events}</p>
                  <h3 className="text-2xl text-champagne mb-1" style={{ fontFamily: "var(--font-heading)", fontWeight: 400 }}>{pkg.name}</h3>
                  <p className="text-3xl text-gradient-gold mb-2" style={{ fontFamily: "var(--font-heading)" }}>{pkg.price}</p>
                  <p className="text-cream/30 text-xs mb-6">{pkg.desc}</p>
                  <ul className="space-y-2.5 mb-8 flex-1">{pkg.features.map(f => (<li key={f} className="flex items-center gap-2 text-cream/50 text-sm"><Check size={14} className="text-gold/60" />{f}</li>))}</ul>
                  <Link href="/contact" className={pkg.popular ? "btn-primary w-full" : "btn-outline w-full"}><span>Inquire Now</span></Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10" style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <Star size={28} className="text-gold mx-auto mb-6 animate-float" />
            <h2 style={{ fontFamily: "var(--font-heading)" }}>Not Sure Which Package?</h2>
            <div className="divider-gold-center mt-4" />
            <p className="text-cream/50 mt-6 max-w-lg mx-auto text-sm mb-8">Let&apos;s discuss your plans and find the perfect fit. Book a free consultation.</p>
            <Link href="/contact" className="btn-primary gold-glow-strong"><span className="flex items-center gap-2">Get Custom Quote<ArrowRight size={14} /></span></Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
