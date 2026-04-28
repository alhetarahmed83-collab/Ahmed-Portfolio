import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: SectionProps) {
  return (
    <section id={id} className="relative scroll-mt-24 px-6 py-20 md:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <span className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
            {eyebrow}
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300 md:text-lg">
            {description}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
