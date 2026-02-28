"use client";

import SectionWrapper from "./SectionWrapper";
import { motion } from "framer-motion";
import {
  Landmark,
  Hotel,
  Shield,
  FileText,
  UserCircle,
  HeartPulse,
  BookOpen,
  Clock,
  ShoppingCart,
  Wallet,
} from "lucide-react";

const products = [
  {
    icon: Landmark,
    name: "Banking & Finance",
    gradient: "from-cerulean to-blue-600",
  },
  {
    icon: Hotel,
    name: "Hotel Management",
    gradient: "from-violet-500 to-purple-700",
  },
  { icon: Shield, name: "Security", gradient: "from-emerald-500 to-teal-700" },
  {
    icon: FileText,
    name: "Insurance",
    gradient: "from-amber-500 to-orange-600",
  },
  { icon: UserCircle, name: "Persona", gradient: "from-rose-500 to-pink-700" },
  {
    icon: HeartPulse,
    name: "Medical Services",
    gradient: "from-red-500 to-rose-700",
  },
  {
    icon: BookOpen,
    name: "Student / Academic Monitoring",
    gradient: "from-indigo-500 to-blue-700",
  },
  {
    icon: Clock,
    name: "Pension Monitoring",
    gradient: "from-teal-500 to-cyan-700",
  },
  {
    icon: ShoppingCart,
    name: "Sale Point",
    gradient: "from-orange-500 to-amber-700",
  },
  { icon: Wallet, name: "PayPOLL", gradient: "from-sky-500 to-cerulean" },
];

export default function Products() {
  return (
    <SectionWrapper
      id="products"
      className="relative bg-gradient-to-b from-offwhite via-white to-offwhite py-28 sm:py-36 overflow-hidden"
    >
      {/* Decorative */}
      <motion.div
        className="absolute top-1/4 -left-20 w-72 h-72 rounded-full border border-cerulean/5"
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute bottom-10 right-20 w-3 h-3 rounded-full bg-cerulean/15" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-cerulean mb-5"
          >
            <span className="h-px w-12 bg-gradient-to-r from-cerulean to-transparent" />
            Software Suite
            <span className="h-px w-12 bg-gradient-to-l from-cerulean to-transparent" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight"
          >
            Expert Series{" "}
            <span className="bg-gradient-to-r from-cerulean to-blue-600 bg-clip-text text-transparent">
              Software
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 max-w-lg mx-auto text-navy/45 text-lg"
          >
            Purpose-built software solutions designed for specific industries
            and business operations.
          </motion.p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 sm:gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.06,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              whileHover={{
                y: -6,
                scale: 1.03,
                transition: { duration: 0.25 },
              }}
              className="group flex flex-col items-center gap-5 rounded-3xl bg-white p-7 sm:p-8 border border-transparent hover:border-cerulean/15 shadow-sm hover:shadow-xl hover:shadow-cerulean/10 transition-all duration-400 cursor-default"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${product.gradient} shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
              >
                <product.icon
                  size={28}
                  className="text-white group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="text-sm font-semibold text-navy text-center leading-tight group-hover:text-cerulean transition-colors duration-300">
                {product.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
