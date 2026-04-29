interface FeedbackSectionProps {
  value: string;
  onChange: (value: string) => void;
}

export default function FeedbackSection({
  value,
  onChange,
}: FeedbackSectionProps) {
  return (
    <div className="glass-panel rounded-xl p-6 shadow-burgundy space-y-4">
      <h3 className="font-headline-md text-xl text-[#D4AF37]">
        Personal Notes
      </h3>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-32 glass-panel rounded-lg p-3 text-on-surface placeholder:text-stone-600 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] border-0 transition-all resize-none"
        placeholder="Share your legendary thoughts..."
      />
    </div>
  );
}
