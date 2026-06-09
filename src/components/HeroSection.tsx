"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { buttonHover, fadeUp, itemReveal, premiumSpring, stagger } from "@/lib/motion";
import type { MotionValue } from "framer-motion";
import type React from "react";
import { useMemo } from "react";

function WordReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const words = useMemo(() => text.split(" "), [text]);

  if (prefersReduced) {
    return <h1 className={className}>{text}</h1>;
  }

  return (
    <motion.h1
      initial="hidden"
      animate="visible"
      variants={stagger(0.05)}
      className={className}
    >
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="inline-block"
        >
          {w}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.h1>
  );
}

function HeroVisual({
  parallaxX,
  parallaxY,
}: {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}) {
  const cardAX = useTransform(parallaxX, (v) => v * -0.75);
  const cardAY = useTransform(parallaxY, (v) => v * -0.6);
  const cardBX = useTransform(parallaxX, (v) => v * 0.9);
  const cardBY = useTransform(parallaxY, (v) => v * 0.75);

  return (
    <div className="relative h-[420px] w-full max-w-[520px]">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 rounded-[36px] bg-[radial-gradient(closest-side,rgba(34,211,238,0.18),transparent_70%)] blur-2xl"
        />
        <motion.div
          initial={{ opacity: 0, backgroundPosition: "0% 50%" }}
          animate={{ opacity: 1, backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{
            opacity: { duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
            backgroundPosition: { duration: 18, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute inset-0 rounded-[36px] bg-[conic-gradient(from_220deg,rgba(56,189,248,0.22),rgba(99,102,241,0.10),rgba(34,211,238,0.18),rgba(255,255,255,0.06))] opacity-40 blur-xl"
          style={{ backgroundSize: "180% 180%" }}
        />
      </div>

      <div className="absolute inset-0 rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur">
        <div className="absolute inset-0 rounded-[28px] bg-[radial-gradient(1200px_500px_at_10%_10%,rgba(34,211,238,0.14),transparent_60%),radial-gradient(900px_500px_at_90%_80%,rgba(99,102,241,0.12),transparent_55%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={{ x: cardAX, y: cardAY, transformStyle: "preserve-3d" }}
        className="absolute left-8 top-10 w-[240px] rounded-2xl border border-white/10 bg-black/40 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.55)] backdrop-blur"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-white/70">System</span>
          <span className="h-2 w-2 rounded-full bg-cyan-300/70" />
        </div>
        <div className="mt-3 h-2 w-28 rounded-full bg-white/10" />
        <div className="mt-2 h-2 w-40 rounded-full bg-white/10" />
        <div className="mt-5 h-20 rounded-xl bg-[linear-gradient(135deg,rgba(34,211,238,0.12),rgba(255,255,255,0.02))] ring-1 ring-white/10" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{ x: cardBX, y: cardBY, transformStyle: "preserve-3d" }}
        className="absolute bottom-12 right-8 w-[260px] rounded-2xl border border-white/10 bg-black/40 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.55)] backdrop-blur"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-white/70">Platform</span>
          <span className="text-xs text-white/50">v2</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-10 rounded-xl bg-white/5 ring-1 ring-white/10"
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-10 bottom-20 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl"
      />
    </div>
  );
}

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const localX = useMotionValue(0);
  const localY = useMotionValue(0);

  const smoothMx = useSpring(mx, premiumSpring);
  const smoothMy = useSpring(my, premiumSpring);
  const smoothX = useSpring(localX, { ...premiumSpring, stiffness: 75, damping: 24 });
  const smoothY = useSpring(localY, { ...premiumSpring, stiffness: 75, damping: 24 });

  const heroTranslateX = useTransform(smoothMx, [-1, 1], [-10, 10]);
  const heroTranslateY = useTransform(smoothMy, [-1, 1], [-8, 8]);
  const visualTranslateX = useTransform(smoothMx, [-1, 1], [-14, 14]);
  const visualTranslateY = useTransform(smoothMy, [-1, 1], [-12, 12]);

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${smoothX}px ${smoothY}px, rgba(34,211,238,0.08), rgba(56,189,248,0.04) 30%, transparent 72%)`;

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;

    mx.set(nx);
    my.set(ny);
    localX.set(x);
    localY.set(y);
  }

  function onMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section
      className="relative overflow-hidden pt-16 sm:pt-20"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-220px] h-[520px] w-[980px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(34,211,238,0.12),transparent_72%)] blur-2xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.06),transparent_25%,transparent_75%,rgba(255,255,255,0.03))] opacity-40" />
        {!prefersReduced ? (
          <motion.div
            className="absolute inset-0"
            style={{ background: spotlight, opacity: 0.7 }}
          />
        ) : null}
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger(0.08, 0.02)}
            style={
              prefersReduced
                ? undefined
                : { x: heroTranslateX, y: heroTranslateY }
            }
          >
            <WordReveal
              text="Building real digital products, platforms, and systems."
              className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
            />

            <motion.p
              variants={itemReveal}
              className="mt-5 max-w-xl text-base leading-7 text-white/70 sm:text-lg"
            >
              I design and engineer modern web experiences — from product platforms to enterprise-grade systems —
              with a focus on clarity, performance, and reliable delivery.
            </motion.p>

            <motion.div variants={stagger(0.07, 0.08)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <motion.a
                href="https://starpoint-eg.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-black transition-all duration-500 hover:scale-[1.02] hover:bg-white/95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
                variants={itemReveal}
                whileHover={buttonHover}
                style={{
                  boxShadow: "0 0 0 1px rgba(255,255,255,0.06), 0 12px 42px rgba(34,211,238,0.16)",
                }}
              >
                Explore StarPoint
              </motion.a>
              <motion.a
                href="#projects"
                className="group inline-flex h-11 items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 text-sm font-medium text-white/90 backdrop-blur transition-all duration-500 hover:border-cyan-300/30 hover:bg-white/7 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
                variants={itemReveal}
                whileHover={buttonHover}
              >
                View My Projects
                <span className="ml-2 text-white/50 transition-colors duration-300 group-hover:text-white/70">
                  ↓
                </span>
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            style={
              prefersReduced
                ? undefined
                : { x: visualTranslateX, y: visualTranslateY }
            }
            className="mx-auto flex w-full justify-center lg:justify-end"
          >
            <HeroVisual parallaxX={smoothMx} parallaxY={smoothMy} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

