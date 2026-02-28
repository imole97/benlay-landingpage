"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="/hero-bg.png"
        alt="Corporate technology team at work"
        fill
        className="object-cover object-center"
        priority
        quality={90}
      />

      {/* Light overlay — lets the image show through */}
      <div className="absolute inset-0 bg-navy/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/30" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-32 pb-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-lg px-5 py-2 text-sm text-white shadow-lg shadow-black/10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cerulean animate-pulse" />
          Formerly Benlay Infotech
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.35,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight drop-shadow-lg"
        >
          Welcome to{" "}
          <span className="bg-gradient-to-r from-cerulean via-sky-400 to-cerulean bg-clip-text text-transparent drop-shadow-none">
            BENLAY Softlogic
          </span>
          <span className="text-white">.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-white/85 leading-relaxed font-light drop-shadow-md"
        >
          Same trusted expertise, a new era of digital solutions.
        </motion.p>

        {/* Copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mx-auto mt-4 max-w-xl text-base text-white/55 italic drop-shadow-sm"
        >
          &ldquo;Information and Communication Technology is the helix on which
          business growth is balanced.&rdquo;
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-2 rounded-full bg-cerulean px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-cerulean/40 hover:bg-cerulean-dark hover:shadow-cerulean/60 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
          >
            Explore Our Story
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="#divisions"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 backdrop-blur-lg bg-white/10 px-8 py-4 text-base font-medium text-white hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            View Divisions
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="mt-24 mx-auto max-w-3xl grid grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl px-4 py-7 shadow-2xl shadow-black/20"
        >
          {[
            { value: "1995", label: "Est. Benlay Infotech" },
            { value: "2022", label: "Benlay Softlogic" },
            { value: "30+", label: "Years Combined" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center px-4">
              <span className="text-2xl sm:text-3xl font-bold text-white">
                {stat.value}
              </span>
              <span className="mt-1 text-xs sm:text-sm text-white/60">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-medium">
            Scroll
          </span>
          <ChevronDown size={20} className="text-white/50" />
        </div>
      </motion.div>
    </section>
  );
}
