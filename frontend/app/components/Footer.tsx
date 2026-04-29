"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const links = ["Privacy", "Terms", "Heritage", "Contact"];

  return (
    <motion.footer
      className="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-6 bg-[#1A1614] border-t border-stone-800"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        className="font-bold text-[#D4AF37] font-headline-md text-sm"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        LEGENDS MICROBREWERY
      </motion.div>
      <motion.div
        className="flex gap-6"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        {links.map((link, index) => (
          <motion.span
            key={link}
            className="font-serif text-stone-600 text-xs tracking-widest cursor-pointer hover:text-[#D4AF37] transition-colors"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + index * 0.1, duration: 0.3 }}
            whileHover={{ y: -2 }}
          >
            {link}
          </motion.span>
        ))}
      </motion.div>
      <motion.div
        className="font-serif text-xs tracking-widest text-stone-600 text-center"
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        © 2026 LEGENDS MICROBREWERY. CRAFTED FOR EXCELLENCE.
      </motion.div>
    </motion.footer>
  );
}
