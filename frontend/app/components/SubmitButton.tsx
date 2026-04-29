interface SubmitButtonProps {
  onSubmit: () => void;
}

export default function SubmitButton({ onSubmit }: SubmitButtonProps) {
  return (
    <button
      onClick={onSubmit}
      className="w-full gold-gradient-bg text-[#2D2824] font-headline-md text-lg py-5 rounded-full shadow-[0_4px_20px_rgba(212,175,55,0.4)] active:scale-95 transition-transform duration-500 uppercase tracking-widest flex items-center justify-center gap-3"
    >
      Submit Feedback
      <span className="material-symbols-outlined text-xl">send</span>
    </button>
  );
}
