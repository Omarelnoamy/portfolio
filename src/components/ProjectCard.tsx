"use client";

import { motion } from "framer-motion";
import { itemReveal, restrainedSpring } from "@/lib/motion";

type ProjectStatus = "Live" | "In Progress" | "Coming Soon";

export type ProjectCardProps = {
  title: string;
  description: string;
  status: ProjectStatus;
  href?: string;
};

function statusStyles(status: ProjectStatus) {
  switch (status) {
    case "Live":
      return "border-emerald-400/20 bg-emerald-400/10 text-emerald-200";
    case "In Progress":
      return "border-cyan-400/20 bg-cyan-400/10 text-cyan-200";
    case "Coming Soon":
      return "border-white/15 bg-white/5 text-white/70";
  }
}

export function ProjectCard({ title, description, status, href }: ProjectCardProps) {
  const Card = (
    <motion.div
      variants={itemReveal}
      whileHover={{
        y: -5,
        scale: 1.015,
        boxShadow:
          "0 0 0 1px rgba(255,255,255,0.08), 0 22px 54px rgba(0,0,0,0.52), 0 0 42px rgba(34,211,238,0.10)",
        transition: restrainedSpring,
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_14px_34px_rgba(0,0,0,0.35)] backdrop-blur"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute -inset-24 bg-[radial-gradient(closest-side,rgba(34,211,238,0.18),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(460px_circle_at_15%_0%,rgba(255,255,255,0.16),transparent_40%)] opacity-40" />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.06),transparent)] translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700" />
      </div>

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-white">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-white/70">{description}</p>
        </div>
        <span
          className={[
            "shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide",
            statusStyles(status),
          ].join(" ")}
        >
          {status}
        </span>
      </div>

      <div className="relative mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="relative mt-4 text-sm text-white/60">
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="transition-colors duration-500 group-hover:text-white/80">
            {href ? "View details" : "Details soon"}
          </span>
        </span>
      </div>
    </motion.div>
  );

  if (!href) return Card;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block">
      {Card}
    </a>
  );
}

