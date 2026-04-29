"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface RatingItemProps {
  label: string;
  value: number;
  onChange: (rating: number) => void;
}

export default function RatingItem({ label, value, onChange }: RatingItemProps) {
  const [hover, setHover] = useState(0);
  const activeRating = hover || value;

  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <p className="font-label-sm text-stone-400">{label}</p>
      <div className="flex gap-2 text-[#D4AF37]">
        {[1, 2, 3, 4, 5].map((star) => {
          const isActive = activeRating >= star;
          return (
            <motion.button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className="material-symbols-outlined cursor-pointer transition-colors"
              style={{
                fontVariationSettings: `'FILL' ${isActive ? 1 : 0}`,
              }}
              whileHover={{ scale: 1.3, rotate: isActive ? 0 : 10 }}
              whileTap={{ scale: 0.85 }}
              animate={{
                scale: isActive ? 1.05 : 0.9,
                color: isActive ? "#D4AF37" : "#78716C",
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 15,
              }}
              aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
            >
              star
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
