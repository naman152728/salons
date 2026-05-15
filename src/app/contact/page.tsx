"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Camera, Send, Calendar, Clock, MessageCircle, ArrowRight, ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const faqs = [
  { q: "How far in advance should I book?", a: "We recommend booking at least 3-6 months in advance for peak wedding season (October-March). For destination weddings, 6+ months is ideal." },
  { q: "Do you offer bridal trials?", a: "Yes! Every bridal package includes a complimentary trial session at our studio, typically scheduled 2-4 weeks before the wedding." },
  { q: "What products do you use?", a: "We exclusively use premium international brands — Charlotte Tilbury, MAC, Dior, Huda Beauty, NARS, and Bobbi Brown. No compromises." },
  { q: "Do you travel for destination weddings?", a: "Absolutely. We've worked across India and internationally. Travel and accommodation are included in our destination packages." },
  { q: "Can you do makeup for bridesmaids and family?", a: "Yes! We offer family and bridesmaid makeup add-ons. Our team can accommodate your entire bridal party." },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    weddingDate: "",
    weddingCity: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission - in production, connect to your backend/email service
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", phone: "", email: "", weddingDate: "", weddingCity: "", message: "" });
  };

  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-5" style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-label justify-center"><span className="hidden" />Get in Touch</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ fontFamily: "var(--font-heading)" }}>
            Reserve Your <span className="text-gradient-gold italic">Consultation</span>
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.8 }} className="divider-gold-center mt-4" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-cream/50 mt-6 max-w-2xl mx-auto text-sm">
            Let&apos;s begin your bridal journey. Fill out the form below or reach out directly — we typically respond within 4 hours.
          </motion.p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <div className="glass rounded-2xl p-8 md:p-10">
                  <h3 className="text-2xl text-champagne mb-8" style={{ fontFamily: "var(--font-heading)" }}>Bridal Inquiry</h3>
                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                        <Send size={24} className="text-gold" />
                      </div>
                      <h4 className="text-champagne text-xl mb-2" style={{ fontFamily: "var(--font-heading)" }}>Thank You!</h4>
                      <p className="text-cream/50 text-sm mb-4">We&apos;ve received your inquiry and will be in touch within 4 hours.</p>
                      <button onClick={() => setSubmitted(false)} className="text-gold text-sm underline">Send another inquiry</button>
                    </div>
                  ) : (
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-cream/40 text-xs tracking-widest uppercase mb-2 block">Your Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Full name" className="w-full bg-surface-2/50 border border-gold/10 rounded-xl px-4 py-3 text-champagne text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/30 transition-colors" />
                      </div>
                      <div>
                        <label className="text-cream/40 text-xs tracking-widest uppercase mb-2 block">Phone / WhatsApp</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 98765 43210" className="w-full bg-surface-2/50 border border-gold/10 rounded-xl px-4 py-3 text-champagne text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/30 transition-colors" />
                      </div>
                    </div>
                    <div>
                      <label className="text-cream/40 text-xs tracking-widest uppercase mb-2 block">Email</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your@email.com" className="w-full bg-surface-2/50 border border-gold/10 rounded-xl px-4 py-3 text-champagne text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/30 transition-colors" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-cream/40 text-xs tracking-widest uppercase mb-2 block">Wedding Date</label>
                        <input type="date" name="weddingDate" value={formData.weddingDate} onChange={handleChange} className="w-full bg-surface-2/50 border border-gold/10 rounded-xl px-4 py-3 text-champagne text-sm focus:outline-none focus:border-gold/30 transition-colors" />
                      </div>
                      <div>
                        <label className="text-cream/40 text-xs tracking-widest uppercase mb-2 block">Wedding City</label>
                        <input type="text" name="weddingCity" value={formData.weddingCity} onChange={handleChange} placeholder="e.g., Udaipur" className="w-full bg-surface-2/50 border border-gold/10 rounded-xl px-4 py-3 text-champagne text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/30 transition-colors" />
                      </div>
                    </div>
                    <div>
                      <label className="text-cream/40 text-xs tracking-widest uppercase mb-2 block">Tell Us About Your Vision</label>
                      <textarea name="message" value={formData.message} onChange={handleChange} rows={4} placeholder="Share your wedding details, style preferences, and any inspiration..." className="w-full bg-surface-2/50 border border-gold/10 rounded-xl px-4 py-3 text-champagne text-sm placeholder:text-cream/20 focus:outline-none focus:border-gold/30 transition-colors resize-none" />
                    </div>
                    <button type="submit" disabled={isSubmitting} className="btn-primary gold-glow w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed">
                      <span className="flex items-center gap-2">{isSubmitting ? "Sending..." : "Send Inquiry"}<Send size={14} /></span>
                    </button>
                  </form>
                  )}
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal delay={0.2}>
                <div className="glass rounded-2xl p-8">
                  <h4 className="text-lg text-champagne mb-6" style={{ fontFamily: "var(--font-heading)" }}>Quick Connect</h4>
                  <div className="space-y-5">
                    {[
                      { icon: Phone, label: "Call / WhatsApp", value: "+91 90531 10505", href: "tel:+919053110505" },
                      { icon: Mail, label: "Email", value: "shyramakeups@gmail.com", href: "mailto:shyramakeups@gmail.com" },
                      { icon: Camera, label: "Instagram", value: "@shyramakeups", href: "#" },
                      { icon: MapPin, label: "Studio", value: "122, near Jai Ram Mandir, Mohammadpur, New Delhi", href: "#" },
                    ].map(({ icon: Icon, label, value, href }) => (
                      <a key={label} href={href} className="flex items-center gap-4 group">
                        <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                          <Icon size={16} className="text-gold" />
                        </div>
                        <div>
                          <p className="text-cream/40 text-xs">{label}</p>
                          <p className="text-champagne text-sm group-hover:text-gold transition-colors">{value}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="glass rounded-2xl p-8">
                  <h4 className="text-lg text-champagne mb-4" style={{ fontFamily: "var(--font-heading)" }}>Response Time</h4>
                  <div className="flex items-center gap-3">
                    <Clock size={16} className="text-gold" />
                    <p className="text-cream/50 text-sm">Usually within <span className="text-gold">4 hours</span></p>
                  </div>
                  <div className="flex items-center gap-3 mt-3">
                    <Calendar size={16} className="text-gold" />
                    <p className="text-cream/50 text-sm">Available <span className="text-gold">7 days a week</span></p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-padding bg-surface/50">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal className="text-center mb-14">
            <p className="section-label justify-center"><span className="hidden" />FAQs</p>
            <h2 style={{ fontFamily: "var(--font-heading)" }}>Common <span className="text-gradient-gold italic">Questions</span></h2>
            <div className="divider-gold-center mt-4" />
          </ScrollReveal>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="glass rounded-xl overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left">
                    <span className="text-champagne text-sm font-medium pr-4">{faq.q}</span>
                    <ChevronDown size={16} className={`text-gold shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  <motion.div initial={false} animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <p className="px-6 pb-6 text-cream/40 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
