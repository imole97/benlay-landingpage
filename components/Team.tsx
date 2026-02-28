"use client";

import { motion, type Variants } from "framer-motion";
import { User, Quote } from "lucide-react";

const team = [
  {
    name: "Olayiwola Fabeku",
    role: "Managing Director",
    initials: "OF",
    gradient: "from-cerulean to-blue-700",
  },
  {
    name: "Olusoji Matthew Olufisayo",
    role: "Executive Director / Cloud Architect",
    initials: "OM",
    gradient: "from-violet-500 to-purple-700",
  },
  {
    name: "Atanda Musibau Gbenro",
    role: "Head, Software Solutions",
    initials: "AM",
    gradient: "from-emerald-500 to-teal-700",
  },
  {
    name: "Ogunsanya Rasheed Adebayo",
    role: "Project / Product Manager",
    initials: "OR",
    gradient: "from-amber-500 to-orange-600",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Team() {
  return (
    <section
      id="team"
      className="relative bg-gradient-to-b from-offwhite via-white to-offwhite py-28 sm:py-36 overflow-hidden"
    >
      {/* Decorative */}
      <motion.div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-cerulean/8"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full border border-navy/5"
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute top-1/2 right-10 w-3 h-3 rounded-full bg-cerulean/15" />

      <motion.div
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            variants={itemVariants}
            className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-cerulean mb-5"
          >
            <span className="h-px w-12 bg-gradient-to-r from-cerulean to-transparent" />
            Leadership
            <span className="h-px w-12 bg-gradient-to-l from-cerulean to-transparent" />
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-cerulean to-blue-600 bg-clip-text text-transparent">
              People
            </span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-lg mx-auto text-navy/45 text-lg"
          >
            Meet the experienced team driving innovation at BENLAYGroup.
          </motion.p>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group flex flex-col items-center text-center"
            >
              {/* Profile circle */}
              <div className="relative mb-7">
                <div
                  className={`w-36 h-36 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-shadow duration-500`}
                >
                  <span className="text-3xl font-bold text-white/90">
                    {member.initials}
                  </span>
                </div>
                {/* Outer ring */}
                <motion.div
                  className="absolute -inset-3 rounded-full border-2 border-dashed border-cerulean/0 group-hover:border-cerulean/20"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{ transformOrigin: "center" }}
                />
                {/* Badge */}
                <motion.div
                  className={`absolute -bottom-2 left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${member.gradient} shadow-lg ring-4 ring-white`}
                  whileHover={{ scale: 1.15 }}
                >
                  <User size={16} className="text-white" />
                </motion.div>
              </div>

              <h3 className="text-base font-bold text-navy group-hover:text-cerulean transition-colors duration-300">
                {member.name}
              </h3>
              <p className="mt-1.5 text-sm text-navy/45 font-medium">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quote block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-24 relative rounded-3xl bg-gradient-to-br from-navy via-navy-light to-navy p-10 sm:p-14 lg:p-16 text-center overflow-hidden"
        >
          {/* Dot pattern */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, rgba(64,152,215,0.5) 1px, transparent 0)",
              backgroundSize: "20px 20px",
            }}
          />
          {/* Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-cerulean/5 blur-[80px]" />

          <div className="relative">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Quote
                size={36}
                className="mx-auto mb-6 text-cerulean/30 rotate-180"
              />
            </motion.div>
            <blockquote className="text-xl sm:text-2xl lg:text-3xl text-white/85 font-medium leading-relaxed max-w-3xl mx-auto">
              &ldquo;Our Strength is in our spread. We have consultants in the
              U.K, solution providers in the USA and India.&rdquo;
            </blockquote>
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-cerulean/40" />
              <span className="text-sm text-cerulean font-semibold tracking-widest uppercase">
                BENLAYGroup B-ITSL
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-cerulean/40" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
