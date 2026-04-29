"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import RatingItem from "./RatingItem";

interface RatingGridProps {
  ratings: { key: string; label: string }[];
  values: Record<string, number>;
  onChange: (key: string, rating: number) => void;
}

export default function RatingGrid({
  ratings,
  values,
  onChange,
}: RatingGridProps) {
  return (
    <motion.div
      className="glass-panel rounded-xl p-6 shadow-burgundy space-y-6"
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.h3
        className="font-headline-md text-xl text-[#D4AF37] text-center"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        Rate the Experience
      </motion.h3>
      <div className="space-y-6">
        {ratings.map(({ key, label }) => (
          <RatingItem
            key={key}
            label={label}
            value={values[key] || 0}
            onChange={(rating) => onChange(key, rating)}
          />
        ))}
      </div>
    </motion.div>
  );
}
