import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function AboutSection() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Developer mindset backed by systems analysis"
      description="I enjoy creating interfaces that look refined and feel intuitive, while also thinking carefully about data flow, requirements, and long-term maintainability."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="glass-panel rounded-[28px] p-7">
            <p className="text-base leading-8 text-slate-300">
              I&apos;m Ahmed, a developer focused on building practical web experiences with
              modern frontend tools and a structured analytical approach. My background in
              system analysis helps me break complex ideas into clear modules, define
              relationships early, and keep the user journey aligned with business goals.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-300">
              I care about clean UI, readable code, and solutions that are both attractive
              and sensible under the hood.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid gap-6">
            <div className="glass-panel rounded-[28px] p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">
                Skills Summary
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-200">
                Responsive frontend development, component architecture, system planning,
                and translating requirements into usable digital products.
              </p>
            </div>

            <div className="glass-panel rounded-[28px] p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">
                Tech Stack Overview
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-200">
                Next.js, React, JavaScript, Tailwind CSS, GitHub workflows, and practical
                AI-assisted development tooling.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
