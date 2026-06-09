"use client";

import { motion } from "framer-motion";
import { buttonHover, itemReveal, sectionReveal, stagger } from "@/lib/motion";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(56,189,248,0.14),transparent_70%)] blur-2xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.06),transparent_30%,transparent_70%,rgba(255,255,255,0.04))] opacity-30" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.h2
            variants={sectionReveal}
            className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Ready to ship something that feels premium?
          </motion.h2>
          <motion.p variants={itemReveal} className="mt-4 text-base leading-7 text-white/70">
            I design and build product-grade experiences with care, performance, and systems thinking.
          </motion.p>

          <motion.div variants={stagger(0.07, 0.06)} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <motion.a
              href="#projects"
              className="group inline-flex h-11 items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 text-sm font-medium text-white/90 backdrop-blur transition-all duration-300 hover:border-cyan-300/30 hover:bg-white/7 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
              variants={itemReveal}
              whileHover={buttonHover}
            >
              View Projects
              <span className="ml-2 text-white/50 transition-colors duration-300 group-hover:text-white/70">
                →
              </span>
            </motion.a>
            <motion.a
              href="https://starpoint-eg.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:bg-white/95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
              variants={itemReveal}
              whileHover={buttonHover}
              style={{
                boxShadow: "0 0 0 1px rgba(255,255,255,0.06), 0 10px 40px rgba(34,211,238,0.18)",
              }}
            >
              Explore StarPoint
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

