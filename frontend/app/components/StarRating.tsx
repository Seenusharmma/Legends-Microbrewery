"use client";

import { useState } from "react";

interface StarRatingProps {
  label: string;
  value: number;
  onChange: (rating: number) => void;
}

export default function StarRating({ label, value, onChange }: StarRatingProps) {
  const [hover, setHover] = useState(0);

  const ratingLabels = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <label className="font-montserrat text-sm font-semibold text-gray-700">
          {label}
        </label>
        <span className="font-montserrat text-xs font-medium text-gold-dark bg-gold/10 px-2.5 py-1 rounded-full">
          {value > 0 ? ratingLabels[value] : "Not rated"}
        </span>
      </div>
      <div className="flex gap-1.5 items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className="cursor-pointer transition-all duration-200 hover:scale-110 focus:outline-none"
            onClick={() => onChange(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`w-9 h-9 transition-all duration-200 ${
                (hover || value) >= star
                  ? "drop-shadow-md"
                  : "opacity-40"
              }`}
              fill={(hover || value) >= star ? "#D4A843" : "none"}
              stroke={(hover || value) >= star ? "#D4A843" : "#9CA3AF"}
              strokeWidth="1"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.563.563 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5z"
              />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
