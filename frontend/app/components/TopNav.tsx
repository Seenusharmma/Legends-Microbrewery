export default function TopNav() {
  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-[#2D2824]/70 backdrop-blur-xl border-b border-[#D4AF37]/20 shadow-[0_10px_30px_rgba(32,0,5,0.4)]">
      <span className="material-symbols-outlined text-[#D4AF37]"></span>
      <h1 className="font-headline-md text-xl tracking-widest uppercase text-[#D4AF37] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
        LEGENDS MICROBREWERY
      </h1>
      <div className="w-8 h-8 rounded-full border border-[#D4AF37]/40 bg-surface-container flex items-center justify-center overflow-hidden">
        <svg
          className="w-5 h-5 text-[#D4AF37]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
          />
        </svg>
      </div>
    </header>
  );
}
