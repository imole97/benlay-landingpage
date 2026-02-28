"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { Building2, Users, TrendingUp } from "lucide-react";
import { useRef } from "react";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-offwhite py-28 sm:py-36 overflow-hidden"
    >
      {/* Floating decorative shapes */}
      <motion.div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-cerulean/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full border border-navy/5"
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute top-1/3 right-10 w-3 h-3 rounded-full bg-cerulean/20" />
      <div className="absolute bottom-1/4 left-1/4 w-2 h-2 rounded-full bg-cerulean/15" />

      <motion.div
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Section label */}
        <motion.div variants={itemVariants} className="mb-4">
          <span className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-cerulean">
            <span className="h-px w-12 bg-gradient-to-r from-cerulean to-transparent" />
            About Us
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Image area with parallax */}
          <motion.div variants={itemVariants} className="relative">
            <motion.div style={{ y: imageY }} className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-navy via-navy-light to-navy shadow-2xl shadow-navy/25">
                {/* Dot grid pattern */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 2px 2px, rgba(64,152,215,0.4) 1px, transparent 0)",
                    backgroundSize: "20px 20px",
                  }}
                />
                {/* Diagonal accent line */}
                <div className="absolute top-0 right-0 w-32 h-32">
                  <div className="absolute top-6 right-6 w-full h-px bg-gradient-to-l from-cerulean/50 to-transparent rotate-45 origin-right" />
                </div>
                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <motion.div
                      className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-cerulean/10 backdrop-blur-sm border border-cerulean/20 mb-5"
                      whileInView={{ rotate: [0, 5, -5, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      viewport={{ once: false }}
                    >
                      <Building2 size={40} className="text-cerulean" />
                    </motion.div>
                    <p className="text-white/50 text-xs font-semibold uppercase tracking-[0.3em]">
                      B-ITSL Corporate
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -bottom-8 -right-4 sm:-right-8 rounded-2xl bg-white p-5 shadow-2xl shadow-navy/15 border border-offwhite-dark"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cerulean/15 to-cerulean/5">
                    <TrendingUp size={22} className="text-cerulean" />
                  </div>
                  <div>
                    <p className="text-[10px] text-navy/40 font-semibold uppercase tracking-wider">
                      Since
                    </p>
                    <p className="text-2xl font-bold text-navy">1995</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -top-4 -left-4 sm:-left-6 rounded-2xl bg-cerulean p-4 shadow-2xl shadow-cerulean/30"
              >
                <div className="flex items-center gap-3">
                  <Users size={18} className="text-white" />
                  <span className="text-sm font-bold text-white">
                    Global Team
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-[1.15]">
              The Framework of{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-cerulean to-blue-600 bg-clip-text text-transparent">
                  BENLAYGroup B-ITSL
                </span>
                <motion.span
                  className="absolute -bottom-1 left-0 h-[3px] bg-gradient-to-r from-cerulean to-blue-600 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-navy/65 leading-[1.8] text-lg">
              <p>
                <strong className="text-navy font-semibold">
                  Benlay Infotech
                </strong>{" "}
                was registered in{" "}
                <span className="text-cerulean font-semibold">1995</span> and{" "}
                <strong className="text-navy font-semibold">
                  Benlay Softlogic
                </strong>{" "}
                in <span className="text-cerulean font-semibold">2022</span>.
                The union of these two is the framework of{" "}
                <strong className="text-navy font-semibold">
                  BENLAYGroup B-ITSL
                </strong>
                .
              </p>
              <p>
                Together, they bring decades of experience in information and
                communication technology, delivering innovative solutions that
                drive business transformation and growth across Africa.
              </p>
            </div>

            {/* Feature cards */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Building2,
                  title: "Established Legacy",
                  desc: "Over 28 years of trusted service",
                  color: "from-cerulean/10 to-blue-100/50",
                },
                {
                  icon: Users,
                  title: "Expert Team",
                  desc: "Global consultants & solution providers",
                  color: "from-navy/5 to-slate-100/50",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="group flex items-start gap-4 rounded-2xl bg-gradient-to-br p-5 border border-offwhite-dark hover:border-cerulean/20 hover:shadow-lg hover:shadow-cerulean/5 transition-all duration-300 cursor-default"
                  style={{
                    backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
                  }}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cerulean/10 group-hover:bg-cerulean/15 transition-colors">
                    <item.icon size={20} className="text-cerulean" />
                  </div>
                  <div>
                    <p className="font-bold text-navy text-sm">{item.title}</p>
                    <p className="text-xs text-navy/45 mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
