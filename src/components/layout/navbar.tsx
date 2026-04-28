"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { navigationItems } from "@/data/portfolio";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-6 pt-6 md:px-10 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="glass-panel rounded-full px-5 py-3">
          <div className="flex items-center justify-between gap-4">
            <a
              href="#home"
              className="font-display text-lg font-bold tracking-[0.24em] text-white uppercase"
            >
              Ahmed
            </a>

            <nav className="hidden items-center gap-6 md:flex">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-slate-300 transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#projects"
              className="hidden rounded-full bg-[linear-gradient(135deg,#38bdf8,#8b5cf6)] px-4 py-2 text-sm font-semibold text-slate-950 transition-transform duration-300 hover:scale-[1.03] md:inline-flex"
            >
              View Projects
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-semibold">{isOpen ? "Close" : "Menu"}</span>
            </button>
          </div>

          <AnimatePresence initial={false}>
            {isOpen ? (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="overflow-hidden md:hidden"
              >
                <div className="flex flex-col gap-3 pt-4">
                  {navigationItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-slate-200"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </motion.nav>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
