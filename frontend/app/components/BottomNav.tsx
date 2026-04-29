export default function BottomNav() {
  const navItems = [
    { icon: "home", label: "Home", active: false },
    { icon: "sports_bar", label: "Taps", active: false },
    { icon: "rate_review", label: "Feedback", active: true },
    { icon: "loyalty", label: "Club", active: false },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-[#2D2824]/80 backdrop-blur-2xl border-t border-[#D4AF37]/30 flex justify-around items-center px-4 py-3 shadow-[0_-10px_40px_rgba(32,0,5,0.6)]">
      {navItems.map(({ icon, label, active }) => (
        <div
          key={label}
          className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 ${
            active
              ? "text-[#D4AF37] bg-[#D4AF37]/10 shadow-[inset_0_0_10px_rgba(212,175,55,0.2)]"
              : "text-stone-500"
          }`}
        >
          <span className="material-symbols-outlined">{icon}</span>
          <span className="font-serif text-[10px] uppercase tracking-tighter">
            {label}
          </span>
        </div>
      ))}
    </nav>
  );
}
