"use client";

import SectionWrapper from "./SectionWrapper";
import DivisionCard from "./DivisionCard";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Server, Globe } from "lucide-react";

const divisions = [
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Quality IT, Telecoms, and Management training programs designed to empower professionals and organizations.",
    items: [
      "IT Professional Training",
      "Telecoms Engineering",
      "Management & Leadership",
      "Certification Programs",
    ],
    gradient: "from-cerulean to-blue-600",
  },
  {
    icon: Briefcase,
    title: "Consulting",
    description:
      "Advisory services, software development, licensing, and ongoing support for enterprise platforms.",
    items: [
      "Software Advisory",
      "Microsoft & Oracle Licensing",
      "Java Development",
      "Enterprise Software Support",
    ],
    gradient: "from-violet-500 to-purple-700",
  },
  {
    icon: Server,
    title: "Hardware & Network",
    description:
      "End-to-end networking, VSAT installations, and hardware procurement from top-tier vendors.",
    items: [
      "VSAT & Satellite Systems",
      "WAN/LAN Deployment",
      "CISCO Sales & Support",
      "IBM, HP, Dell & Mac Hardware",
    ],
    gradient: "from-emerald-500 to-teal-700",
  },
  {
    icon: Globe,
    title: "Multimedia & Web",
    description:
      "Digital presence solutions from CBTs to full e-commerce platforms, web development, and hosting.",
    items: [
      "Computer-Based Training (CBTs)",
      "E-Commerce Platforms",
      "Web Development",
      "Domain & Hosting Services",
    ],
    gradient: "from-amber-500 to-orange-600",
  },
];

export default function Divisions() {
  return (
    <SectionWrapper
      id="divisions"
      className="relative bg-gradient-to-b from-white via-slate-50/50 to-white py-28 sm:py-36 overflow-hidden"
    >
      {/* Decorative */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 rounded-full border border-cerulean/5"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute bottom-20 left-10 w-4 h-4 rounded-full bg-cerulean/10" />
      <div className="absolute top-1/3 left-1/4 w-2 h-2 rounded-full bg-violet-500/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-cerulean mb-5"
          >
            <span className="h-px w-12 bg-gradient-to-r from-cerulean to-transparent" />
            What We Do
            <span className="h-px w-12 bg-gradient-to-l from-cerulean to-transparent" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight"
          >
            Our Four Major{" "}
            <span className="bg-gradient-to-r from-cerulean to-blue-600 bg-clip-text text-transparent">
              Divisions
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 max-w-lg mx-auto text-navy/45 text-lg"
          >
            Comprehensive ICT solutions delivered through four specialized
            pillars of excellence.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {divisions.map((div, i) => (
            <DivisionCard key={div.title} {...div} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
