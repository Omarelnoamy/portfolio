"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type React from "react";
import { useRef } from "react";
import {
  buttonHover,
  itemReveal,
  premiumSpring,
  restrainedSpring,
  sectionReveal,
  stagger,
} from "@/lib/motion";

export function FeaturedProject() {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const mockupY = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const contentY = useTransform(scrollYProgress, [0, 1], [6, -6]);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, {
    ...premiumSpring,
    stiffness: 90,
    damping: 20,
  });
  const smoothRotateY = useSpring(rotateY, {
    ...premiumSpring,
    stiffness: 90,
    damping: 20,
  });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;

    // subtle: max ~6deg
    rotateY.set((px - 0.5) * 8);
    rotateX.set(-(py - 0.5) * 8);
  }

  function onLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={stagger(0.08)}
        >
          <motion.div
            variants={sectionReveal}
            className="mb-6 flex items-end justify-between gap-6"
          >
            <div>
              <p className="text-xs font-medium tracking-widest text-white/55">
                FEATURED PROJECT
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                StarPoint
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">
                Sports booking &amp; tournament platform — built with a product
                mindset: clean UX, scalable systems, and high performance.
              </p>
            </div>
            <a
              href="https://starpoint-eg.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 text-sm font-medium text-white/90 backdrop-blur transition-all duration-300 hover:border-cyan-300/30 hover:bg-white/7 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40 sm:inline-flex"
            >
              Visit Live Website
            </a>
          </motion.div>

          <motion.div
            variants={itemReveal}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{
              rotateX: prefersReduced ? 0 : smoothRotateX,
              rotateY: prefersReduced ? 0 : smoothRotateY,
              transformStyle: "preserve-3d",
            }}
            whileHover={{
              y: -4,
              scale: 1.005,
              boxShadow:
                "0 0 0 1px rgba(255,255,255,0.04), 0 38px 90px rgba(0,0,0,0.58), 0 0 52px rgba(34,211,238,0.08)",
              transition: restrainedSpring,
            }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute -inset-28 bg-[radial-gradient(closest-side,rgba(34,211,238,0.18),transparent_70%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.06),transparent)] translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700" />
            </div>

            <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <motion.div
                className="relative"
                style={{ y: prefersReduced ? 0 : contentY }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/80" />
                  Live platform
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                  Product-grade sports experience
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/70 sm:text-base">
                  Designed for clarity and speed — with robust flows for venues,
                  tournaments, and users.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <motion.a
                    href="https://starpoint-eg.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:bg-white/95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
                    whileHover={buttonHover}
                    style={{
                      boxShadow:
                        "0 0 0 1px rgba(255,255,255,0.06), 0 10px 40px rgba(34,211,238,0.18)",
                    }}
                  >
                    Visit Live Website
                  </motion.a>
                  <motion.a
                    href="#projects"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 text-sm font-medium text-white/90 backdrop-blur transition-all duration-300 hover:border-cyan-300/30 hover:bg-white/7 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
                    whileHover={buttonHover}
                  >
                    More projects
                  </motion.a>
                </div>
              </motion.div>

              <motion.div
                style={{ y: mockupY, transformStyle: "preserve-3d" }}
                className="relative"
              >
                <div className="relative mx-auto aspect-[10/7] w-full max-w-[520px] rounded-2xl border border-white/10 bg-black/40 p-3 shadow-[0_25px_80px_rgba(0,0,0,0.65)] backdrop-blur">
                  <div className="flex items-center gap-2 px-2 py-1">
                    <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                    <span className="h-2 w-2 rounded-full bg-amber-300/70" />
                    <span className="h-2 w-2 rounded-full bg-emerald-300/70" />
                    <div className="ml-3 h-2 w-40 rounded-full bg-white/10" />
                  </div>
                  <div className="mt-3 grid grid-cols-12 gap-3">
                    <div className="col-span-4 rounded-xl bg-white/5 ring-1 ring-white/10" />
                    <div className="col-span-8 rounded-xl bg-[linear-gradient(135deg,rgba(34,211,238,0.14),rgba(99,102,241,0.08),rgba(255,255,255,0.03))] ring-1 ring-white/10" />
                    <div className="col-span-8 h-28 rounded-xl bg-white/5 ring-1 ring-white/10" />
                    <div className="col-span-4 h-28 rounded-xl bg-white/5 ring-1 ring-white/10" />
                  </div>
                </div>

                <div className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,rgba(34,211,238,0.16),transparent_70%)] blur-2xl" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
