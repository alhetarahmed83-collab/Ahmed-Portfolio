import { socialLinks } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="px-6 pb-10 pt-4 md:px-10 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 rounded-[28px] border border-white/10 bg-white/5 px-6 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>Built with Next.js, Tailwind CSS, and Framer Motion.</p>
        <div className="flex items-center gap-4">
          <a href={`mailto:${socialLinks.email}`} className="hover:text-white">
            {socialLinks.email}
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
