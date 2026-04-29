"use client";

import { motion } from "framer-motion";

interface SubmitButtonProps {
  onSubmit: () => void;
}

export default function SubmitButton({ onSubmit }: SubmitButtonProps) {
  return (
    <motion.button
      onClick={onSubmit}
      className="w-full gold-gradient-bg text-[#2D2824] font-headline-md text-lg py-5 rounded-full shadow-[0_4px_20px_rgba(212,175,55,0.4)] uppercase tracking-widest flex items-center justify-center gap-3"
      whileHover={{ scale: 1.02, y: -3, boxShadow: "0 8px 30px rgba(212,175,55,0.5)" }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      Submit Feedback
      <motion.span
        className="material-symbols-outlined text-xl"
        animate={{ x: [0, 4, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
      >
        send
      </motion.span>
    </motion.button>
  );
}
