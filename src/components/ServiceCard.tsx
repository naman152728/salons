"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  price?: string;
  image?: string;
  index?: number;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  price,
  image,
  index = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -8 }}
      className="group relative glass rounded-2xl p-8 transition-all duration-500 hover:border-gold/30 hover:gold-glow cursor-pointer overflow-hidden"
    >
      {/* Background Image */}
      {image && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
      )}

      {/* Gold border glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-500">
          <Icon size={22} className="text-gold" />
        </div>

        {/* Content */}
        <h3
          className="text-xl mb-3 text-champagne group-hover:text-gradient-gold transition-all duration-300"
          style={{ fontFamily: "var(--font-heading)", fontWeight: 400 }}
        >
          {title}
        </h3>
        <p className="text-cream/50 text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* Price */}
        {price && (
          <p className="text-gold text-sm font-medium tracking-wide">
            {price}
          </p>
        )}

        {/* Bottom line */}
        <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
      </div>
    </motion.div>
  );
}
