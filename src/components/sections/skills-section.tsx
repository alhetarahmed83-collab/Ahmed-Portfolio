import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SkillGroup } from "@/components/ui/skill-group";
import { skillGroups } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Focused capabilities across the stack"
      description="Grouped skills that reflect the tools and areas I use most when planning, building, and polishing products."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.08}>
            <SkillGroup {...group} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
