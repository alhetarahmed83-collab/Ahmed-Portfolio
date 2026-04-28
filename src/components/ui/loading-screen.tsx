"use client";

import { motion } from "framer-motion";

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04070f]"
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.8, ease: "linear", repeat: Number.POSITIVE_INFINITY }}
          className="h-16 w-16 rounded-full border border-cyan-300/20 border-t-cyan-300 border-r-fuchsia-400"
        />
        <div className="text-center">
          <p className="font-display text-2xl font-semibold text-white">
            Ahmed
          </p>
          <p className="mt-2 text-sm uppercase tracking-[0.34em] text-slate-400">
            Loading portfolio
          </p>
        </div>
      </div>
    </motion.div>
  );
}
