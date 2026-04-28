"use client";

import { motion } from "framer-motion";

type SkillGroupProps = {
  title: string;
  skills: string[];
};

export function SkillGroup({ title, skills }: SkillGroupProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="glass-panel rounded-[24px] p-6"
    >
      <h3 className="font-display text-xl font-semibold text-white">
        {title}
      </h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 text-sm text-slate-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
