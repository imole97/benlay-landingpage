"use client";

import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

interface DivisionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  items: string[];
  index: number;
  gradient: string;
}

export default function DivisionCard({
  icon: Icon,
  title,
  description,
  items,
  index,
  gradient,
}: DivisionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
      className="group relative rounded-3xl bg-white p-8 shadow-sm hover:shadow-2xl hover:shadow-cerulean/15 transition-all duration-500 overflow-hidden border border-transparent hover:border-cerulean/15"
    >
      {/* Gradient accent on hover */}
      <div
        className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-3xl`}
      />

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div
          className={`absolute top-0 right-0 w-full h-full bg-gradient-to-bl ${gradient} opacity-[0.04] rounded-bl-full`}
        />
      </div>

      {/* Icon */}
      <motion.div
        className={`mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} shadow-lg`}
        whileHover={{ rotate: [0, -5, 5, 0], transition: { duration: 0.5 } }}
      >
        <Icon size={28} className="text-white" />
      </motion.div>

      {/* Title */}
      <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-cerulean transition-colors duration-300">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-navy/55 mb-5 leading-relaxed">{description}</p>

      {/* Divider */}
      <div className="h-px w-12 bg-gradient-to-r from-cerulean/30 to-transparent mb-5 group-hover:w-full transition-all duration-500" />

      {/* Items */}
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <motion.li
            key={item}
            className="flex items-center gap-3 text-sm text-navy/50 group-hover:text-navy/65 transition-colors"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${gradient} shrink-0`}
            />
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
