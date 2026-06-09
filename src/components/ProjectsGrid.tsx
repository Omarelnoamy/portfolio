"use client";

import { motion } from "framer-motion";
import { sectionReveal, stagger } from "@/lib/motion";
import { ProjectCard } from "@/components/ProjectCard";

export function ProjectsGrid() {
  return (
    <section id="projects" className="relative py-16 sm:py-20 scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger(0.08)}
        >
          <motion.div variants={sectionReveal} className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-widest text-white/55">PROJECTS</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Selected work
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">
                A mix of product platforms, domain-heavy systems, and upcoming builds.
              </p>
            </div>
          </motion.div>

          <motion.div variants={stagger(0.08, 0.06)} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ProjectCard
              title="UniHub"
              description="University hub for students, services, and resources."
              status="In Progress"
            />
            <ProjectCard
              title="My Medical Passport"
              description="Personal medical record access — secure, portable, and user-first."
              status="In Progress"
              href="https://mymedicalpassport.vercel.app"
            />
            <ProjectCard
              title="Smart Venue"
              description="Venue operations suite — bookings, schedules, and management."
              status="Live"
            />
            <ProjectCard
              title="CRM"
              description="A focused CRM built for real workflows (coming soon)."
              status="Coming Soon"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

