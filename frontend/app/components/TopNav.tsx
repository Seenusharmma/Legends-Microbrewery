"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function TopNav() {
  return (
    <motion.header
      className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-3 bg-[#2D2824]/70 backdrop-blur-xl border-b border-[#D4AF37]/20 shadow-[0_10px_30px_rgba(32,0,5,0.4)]"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        className="w-10 h-10 relative"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <Image
          src="/images/Logo.png"
          alt="Legends Microbrewery Logo"
          fill
          className="object-contain rounded-full"
          priority
        />
      </motion.div>
      <motion.h1
        className="font-headline-md text-lg md:text-xl tracking-widest uppercase text-[#D4AF37] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        LEGENDS MICROBREWERY
      </motion.h1>
      <div className="w-10 h-10" />
    </motion.header>
  );
}
