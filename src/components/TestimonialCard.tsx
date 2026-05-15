"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  rating: number;
  index?: number;
}

export default function TestimonialCard({
  name,
  role,
  text,
  rating,
  index = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative glass rounded-2xl p-8 md:p-10 group hover:border-gold/20 transition-all duration-500"
    >
      {/* Quote icon */}
      <div className="absolute top-6 right-6 text-gold/10 group-hover:text-gold/20 transition-colors duration-500">
        <Quote size={40} />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={
              i < rating
                ? "fill-gold text-gold"
                : "fill-transparent text-gold/20"
            }
          />
        ))}
      </div>

      {/* Text */}
      <p
        className="text-champagne/80 text-lg leading-relaxed mb-8 italic"
        style={{ fontFamily: "var(--font-heading)", fontWeight: 300 }}
      >
        &ldquo;{text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold/30 to-rose/20 flex items-center justify-center text-champagne text-sm font-medium">
          {name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div>
          <p className="text-champagne text-sm font-medium">{name}</p>
          <p className="text-cream/40 text-xs tracking-wide">{role}</p>
        </div>
      </div>

      {/* Subtle bottom glow */}
      <div className="absolute bottom-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </motion.div>
  );
}
