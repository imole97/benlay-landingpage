"use client";

import { motion } from "framer-motion";
import {
  Lightbulb,
  Target,
  Cog,
  MonitorSmartphone,
  Network,
  Zap,
  Radio,
  Wrench,
  GraduationCap,
} from "lucide-react";

const aims = [
  { icon: MonitorSmartphone, label: "Hardware" },
  { icon: Network, label: "Networking" },
  { icon: Zap, label: "Power (Solar/Inverter)" },
  { icon: Radio, label: "Communication" },
  { icon: Wrench, label: "Project Turnkey" },
  { icon: GraduationCap, label: "Training" },
];

const rows = [
  {
    icon: Lightbulb,
    label: "Our Belief",
    quote: "A working system need not be managed by an IT Expert.",
    description:
      "We design systems that are intuitive, reliable, and user-friendly—empowering anyone to operate with confidence.",
    direction: "left" as const,
    gradient: "from-cerulean/20 to-blue-500/5",
  },
  {
    icon: Target,
    label: "Our Aim",
    quote: "One Shop, One Process, Delivering Peace of Mind.",
    description: null,
    direction: "right" as const,
    gradient: "from-violet-500/15 to-purple-500/5",
  },
  {
    icon: Cog,
    label: "Design Methodology",
    quote: "Fully integrated into accounting, control, and reporting systems.",
    description:
      "Our solutions are designed to seamlessly embed into your existing business processes, connecting accounting, operations control, and executive reporting into one unified ecosystem.",
    direction: "left" as const,
    gradient: "from-emerald-500/15 to-teal-500/5",
  },
];

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative bg-navy py-28 sm:py-36 overflow-hidden"
    >
      {/* Animated background pattern */}
      <motion.div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(64,152,215,0.6) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "32px 32px"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 right-1/4 w-72 h-72 rounded-full bg-cerulean/5 blur-[100px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-1/4 w-56 h-56 rounded-full bg-violet-500/5 blur-[80px]"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-cerulean mb-5"
          >
            <span className="h-px w-12 bg-gradient-to-r from-cerulean/50 to-transparent" />
            Our Philosophy
            <span className="h-px w-12 bg-gradient-to-l from-cerulean/50 to-transparent" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
          >
            Philosophy &{" "}
            <span className="bg-gradient-to-r from-cerulean to-sky-400 bg-clip-text text-transparent">
              Methodology
            </span>
          </motion.h2>
        </div>

        {/* Three rows */}
        <div className="space-y-8">
          {rows.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: row.direction === "left" ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              whileHover={{ scale: 1.01, transition: { duration: 0.3 } }}
              className="group relative rounded-3xl border border-white/[0.08] bg-gradient-to-r p-8 sm:p-10 lg:p-12 hover:border-white/15 transition-all duration-500 overflow-hidden"
              style={{
                backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
              }}
            >
              {/* Glow on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${row.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}
              />

              <div className="relative flex items-start gap-6">
                <motion.div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/[0.08] border border-white/[0.06] backdrop-blur-sm"
                  whileInView={{ rotate: [0, 360] }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: 0.4 + i * 0.1,
                    ease: "easeOut",
                  }}
                >
                  <row.icon size={28} className="text-cerulean" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-cerulean/80 mb-4">
                    {row.label}
                  </h3>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white leading-snug">
                    &ldquo;{row.quote}&rdquo;
                  </p>
                  {row.description && (
                    <p className="mt-4 text-sm sm:text-base text-white/40 leading-relaxed max-w-2xl">
                      {row.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Sub-aims grid for "Our Aim" */}
              {row.label === "Our Aim" && (
                <div className="relative mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {aims.map((aim, j) => (
                    <motion.div
                      key={aim.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + j * 0.06 }}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className="flex flex-col items-center gap-3 rounded-2xl bg-white/[0.06] border border-white/[0.06] backdrop-blur-sm p-5 hover:bg-white/[0.12] hover:border-cerulean/20 transition-all duration-300 cursor-default"
                    >
                      <aim.icon size={22} className="text-cerulean/70" />
                      <span className="text-[11px] text-white/55 text-center font-medium leading-tight">
                        {aim.label}
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
