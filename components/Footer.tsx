"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Divisions", href: "#divisions" },
  { label: "Products", href: "#products" },
  { label: "Clients", href: "#clients" },
  { label: "Team", href: "#team" },
];

const contactCards = [
  {
    icon: MapPin,
    title: "Headquarters",
    gradient: "from-cerulean to-blue-600",
    content: (
      <p className="text-white/55 text-sm leading-relaxed">
        1 Olayinka Bamgbose Street,
        <br />
        Ikeja, Lagos State,
        <br />
        Nigeria.
      </p>
    ),
  },
  {
    icon: Phone,
    title: "Contact Info",
    gradient: "from-violet-500 to-purple-700",
    content: (
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm text-white/55">
          <Phone size={13} className="text-cerulean/50 shrink-0" />
          0805-248-2829
        </div>
        <div className="flex items-center gap-3 text-sm text-white/55">
          <Phone size={13} className="text-cerulean/50 shrink-0" />
          0802-345-6789
        </div>
        <div className="flex items-center gap-3 text-sm text-white/55 break-all">
          <Mail size={13} className="text-cerulean/50 shrink-0" />
          benlay_infotechng@yahoo.com
        </div>
        <div className="flex items-center gap-3 text-sm text-white/55">
          <Mail size={13} className="text-cerulean/50 shrink-0" />
          sales@benlaygroup.com
        </div>
      </div>
    ),
  },
  {
    icon: Globe,
    title: "Our Network",
    gradient: "from-emerald-500 to-teal-700",
    content: (
      <ul className="space-y-3">
        {["Abuja (FCT)", "Cross River State", "Osun State"].map((loc) => (
          <li
            key={loc}
            className="flex items-center gap-3 text-sm text-white/55"
          >
            <MapPin size={12} className="text-cerulean/50 shrink-0" />
            {loc}
          </li>
        ))}
      </ul>
    ),
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-navy overflow-hidden">
      {/* Gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-cerulean/40 to-transparent" />

      {/* Decorative */}
      <motion.div
        className="absolute bottom-20 left-1/4 w-72 h-72 rounded-full bg-cerulean/5 blur-[120px]"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-20 right-1/3 w-48 h-48 rounded-full bg-violet-500/5 blur-[80px]"
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Contact section */}
        <div className="py-20 sm:py-24 border-b border-white/[0.06]">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-cerulean mb-5"
            >
              <span className="h-px w-12 bg-gradient-to-r from-cerulean/50 to-transparent" />
              Get in Touch
              <span className="h-px w-12 bg-gradient-to-l from-cerulean/50 to-transparent" />
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
            >
              Contact{" "}
              <span className="bg-gradient-to-r from-cerulean to-sky-400 bg-clip-text text-transparent">
                Us
              </span>
            </motion.h2>
          </div>

          {/* 3-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {contactCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className="group rounded-3xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-sm p-8 lg:p-10 hover:border-white/10 hover:bg-white/[0.06] transition-all duration-500"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${card.gradient} shadow-lg`}
                  >
                    <card.icon size={20} className="text-white" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-white group-hover:text-cerulean transition-colors duration-300">
                    {card.title}
                  </h3>
                </div>
                {card.content}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cerulean to-cerulean-dark font-bold text-white text-sm shadow-lg shadow-cerulean/20 group-hover:shadow-cerulean/40 transition-shadow">
              B
            </div>
            <span className="text-sm font-semibold text-white/70 group-hover:text-white/90 transition-colors">
              BENLAY<span className="text-cerulean">Group</span>
            </span>
          </Link>

          <nav className="hidden sm:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-white/35 hover:text-cerulean transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="text-xs text-white/25">
            © 2026 BENLAYGroup B-ITSL. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
