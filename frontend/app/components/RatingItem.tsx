interface RatingItemProps {
  label: string;
  value: number;
  onChange: (rating: number) => void;
}

export default function RatingItem({ label, value, onChange }: RatingItemProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="font-label-sm text-stone-400">{label}</p>
      <div className="flex gap-2 text-[#D4AF37]">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="material-symbols-outlined cursor-pointer transition-colors"
            style={{
              fontVariationSettings: `'FILL' ${star <= value ? 1 : 0}`,
            }}
            aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
          >
            star
          </button>
        ))}
      </div>
    </div>
  );
}
