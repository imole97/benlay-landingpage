"use client";

import { motion } from "framer-motion";

const clients = [
  "MICRO-EX",
  "WRPC",
  "Federal Ministry of Communications",
  "Acen Insurance",
  "NEM Insurance",
  "Target Road",
  "Kapital Insurance",
  "Channel View Hotels",
  "CB FORMS",
  "Uzuakoli Microfinance",
  "Ekondo Bank",
];

export default function Clients() {
  const marqueeItems = [...clients, ...clients];

  return (
    <section
      id="clients"
      className="relative bg-navy py-28 sm:py-36 overflow-hidden"
    >
      {/* Animated background */}
      <motion.div
        className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-cerulean/5 blur-[120px]"
        animate={{ x: [0, 50, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-violet-500/5 blur-[100px]"
        animate={{ x: [0, -40, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      />

      <div className="relative">
        {/* Header */}
        <div className="text-center mb-16 px-4">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-cerulean mb-5"
          >
            <span className="h-px w-12 bg-gradient-to-r from-cerulean/50 to-transparent" />
            Trusted By
            <span className="h-px w-12 bg-gradient-to-l from-cerulean/50 to-transparent" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-cerulean to-sky-400 bg-clip-text text-transparent">
              Clients
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 max-w-lg mx-auto text-white/35 text-lg"
          >
            Proudly serving leading organizations across Nigeria and beyond.
          </motion.p>
        </div>

        {/* Marquee */}
        <div className="relative">
          {/* Gradient fades */}
          <div className="absolute left-0 top-0 bottom-0 w-32 sm:w-48 bg-gradient-to-r from-navy via-navy/80 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 sm:w-48 bg-gradient-to-l from-navy via-navy/80 to-transparent z-10" />

          <div className="flex animate-marquee">
            {marqueeItems.map((client, i) => (
              <div
                key={`${client}-${i}`}
                className="flex-shrink-0 mx-3 sm:mx-4"
              >
                <div className="group flex items-center justify-center h-20 sm:h-24 px-10 sm:px-14 rounded-2xl border border-white/[0.08] bg-white/[0.04] backdrop-blur-sm hover:bg-white/[0.08] hover:border-cerulean/25 transition-all duration-400">
                  <span className="text-sm sm:text-base font-semibold text-white/55 whitespace-nowrap group-hover:text-cerulean transition-colors duration-300">
                    {client}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
