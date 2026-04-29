"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative h-[397px] w-full flex flex-col items-center justify-end pb-12 px-6 overflow-hidden pt-16">
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <Image
          src="/images/craousal.jpg"
          alt="Legends Microbrewery interior"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
      </motion.div>
      <motion.div
        className="relative z-10 text-center space-y-4 px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        <motion.p
          className="font-label-sm text-[#D4AF37] uppercase tracking-[0.4em] text-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Welcome to the
        </motion.p>
        <motion.h2
          className="font-display-lg text-5xl md:text-6xl text-[#D4AF37] gold-glow-text leading-[1.1] tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Kingdom
          <br />
          <span className="italic font-serif">of</span> Brews
        </motion.h2>
        <motion.div
          className="w-16 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent mx-auto"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        />
        <motion.p
          className="font-body-md text-stone-400 max-w-sm mx-auto text-base leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          Bengaluru&apos;s finest microbrewery. Bold craft beers, royal feasts, an ambiance fit for legends.
        </motion.p>
      </motion.div>
    </section>
  );
}
