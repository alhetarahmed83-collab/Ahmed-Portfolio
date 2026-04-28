"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { socialLinks } from "@/data/portfolio";

export function ContactSection() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let&apos;s build something thoughtful"
      description="If you have a project idea, collaboration, or role in mind, feel free to reach out through email, GitHub, or the form below."
    >
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <div className="glass-panel rounded-[28px] p-7">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">
              Contact Info
            </p>
            <div className="mt-6 space-y-4 text-slate-200">
              <p>
                <span className="block text-sm text-slate-400">Email</span>
                <a href={`mailto:${socialLinks.email}`} className="text-lg hover:text-white">
                  {socialLinks.email}
                </a>
              </p>
              <p>
                <span className="block text-sm text-slate-400">GitHub</span>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lg hover:text-white"
                >
                  github.com/yourusername
                </a>
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <motion.form
            onSubmit={(event) => event.preventDefault()}
            whileHover={{ y: -4 }}
            className="glass-panel rounded-[28px] p-7"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Name</span>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition-colors focus:border-cyan-300"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-300">Email</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition-colors focus:border-cyan-300"
                />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm text-slate-300">Subject</span>
              <input
                type="text"
                placeholder="Project inquiry"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition-colors focus:border-cyan-300"
              />
            </label>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm text-slate-300">Message</span>
              <textarea
                rows={5}
                placeholder="Tell me about your idea..."
                className="w-full rounded-3xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition-colors focus:border-cyan-300"
              />
            </label>

            <button
              type="submit"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#38bdf8,#8b5cf6)] px-7 py-3.5 text-base font-semibold text-slate-950 transition-transform duration-300 hover:scale-[1.03]"
            >
              Send Message
            </button>
          </motion.form>
        </Reveal>
      </div>
    </Section>
  );
}
