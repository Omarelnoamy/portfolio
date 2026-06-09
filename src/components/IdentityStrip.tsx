"use client";

import { motion } from "framer-motion";
import { itemReveal, restrainedSpring, stagger } from "@/lib/motion";

const items = [
  "Product Platforms",
  "Enterprise Systems",
  "Medical Applications",
  "Sports-Tech Solutions",
];

export function IdentityStrip() {
  return (
    <section className="relative py-12 sm:py-14">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((label) => (
            <motion.div
              key={label}
              variants={itemReveal}
              whileHover={{
                y: -3,
                scale: 1.01,
                boxShadow:
                  "0 0 0 1px rgba(110,231,255,0.22), 0 16px 38px rgba(0,0,0,0.4), 0 0 30px rgba(34,211,238,0.08)",
              }}
              transition={restrainedSpring}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 shadow-[0_8px_26px_rgba(0,0,0,0.26)] backdrop-blur"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute -inset-20 bg-[radial-gradient(closest-side,rgba(34,211,238,0.14),transparent_70%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.12),transparent)] translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700" />
              </div>
              <div className="relative flex items-center justify-between gap-4">
                <span className="text-sm font-medium tracking-tight text-white/85">
                  {label}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/70 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

