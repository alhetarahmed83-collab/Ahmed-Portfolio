"use client";

import { motion } from "framer-motion";
import { stats, techStack } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pb-20 pt-12 md:px-10 lg:px-12">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <Reveal>
            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200">
              Available for new opportunities
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="font-display mt-6 text-5xl font-bold leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
              Ahmed
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="font-display mt-4 max-w-2xl text-2xl font-medium text-slate-200 md:text-3xl">
              Full Stack Developer & System Analyst
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              I design and build modern digital experiences with a strong eye for structure,
              usability, and scalable system thinking. From interfaces to workflows, I like
              turning ideas into clean, dependable products.
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#38bdf8,#8b5cf6)] px-7 py-3.5 text-base font-semibold text-slate-950 transition-transform duration-300 hover:scale-[1.03]"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition-colors duration-300 hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap gap-3">
              {techStack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18} className="lg:justify-self-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="glass-panel section-ring relative overflow-hidden rounded-[32px] p-6"
          >
            <div className="grid-overlay absolute inset-0 opacity-70" />
            <div className="relative">
              <div className="rounded-[26px] border border-white/10 bg-[linear-gradient(145deg,rgba(15,23,42,0.92),rgba(8,47,73,0.78),rgba(88,28,135,0.75))] p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/75">
                  Snapshot
                </p>
                <p className="font-display mt-4 text-3xl font-semibold text-white">
                  Building products with logic, clarity, and motion.
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="rounded-[24px] border border-white/10 bg-black/20 p-5"
                  >
                    <p className="font-display text-3xl font-bold text-white">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
