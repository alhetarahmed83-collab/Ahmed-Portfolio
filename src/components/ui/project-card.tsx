"use client";

import { motion } from "framer-motion";

type ProjectCardProps = {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  imageLabel: string;
};

export function ProjectCard({
  title,
  description,
  technologies,
  githubUrl,
  imageLabel,
}: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="glass-panel section-ring group flex h-full flex-col overflow-hidden rounded-[28px]"
    >
      <div className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(135deg,rgba(56,189,248,0.20),rgba(139,92,246,0.28),rgba(15,23,42,0.92))] p-6">
        <div className="grid-overlay absolute inset-0 opacity-70" />
        <div className="relative flex h-44 items-end rounded-[20px] border border-white/10 bg-black/20 p-5">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-cyan-200/80">
              Image Placeholder
            </p>
            <p className="font-display mt-2 text-2xl font-semibold text-white">
              {imageLabel}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex-1">
          <h3 className="font-display text-2xl font-semibold text-white">
            {title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-300">{description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-100"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition-colors duration-300 hover:bg-white/10"
        >
          GitHub Repository
          <span className="text-cyan-300 transition-transform duration-300 group-hover:translate-x-1">
            -&gt;
          </span>
        </a>
      </div>
    </motion.article>
  );
}
