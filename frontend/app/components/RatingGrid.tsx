"use client";

import { useState } from "react";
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
    <div className="glass-panel rounded-xl p-6 shadow-burgundy space-y-6">
      <h3 className="font-headline-md text-xl text-[#D4AF37] text-center">
        Rate the Experience
      </h3>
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
    </div>
  );
}
