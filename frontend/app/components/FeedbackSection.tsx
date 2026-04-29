"use client";

import { motion } from "framer-motion";

interface FeedbackSectionProps {
  value: string;
  onChange: (value: string) => void;
}

export default function FeedbackSection({
  value,
  onChange,
}: FeedbackSectionProps) {
  return (
    <motion.div
      className="glass-panel rounded-xl p-6 shadow-burgundy space-y-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.h3
        className="font-headline-md text-xl text-[#D4AF37]"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        Personal Notes
      </motion.h3>
      <motion.textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.ctrlKey) {
            e.preventDefault();
          }
        }}
        className="w-full h-32 glass-panel rounded-lg p-3 text-on-surface placeholder:text-stone-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] border-0 transition-all resize-none"
        placeholder="Share your legendary thoughts..."
        whileFocus={{ scale: 1.01, boxShadow: "0 0 20px rgba(212,175,55,0.1)" }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  );
}
