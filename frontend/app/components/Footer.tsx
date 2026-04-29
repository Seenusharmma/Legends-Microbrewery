export default function Footer() {
  return (
    <footer className="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-6 bg-[#1A1614] border-t border-stone-800 mb-20">
      <div className="font-bold text-[#D4AF37] font-headline-md text-sm">
        LEGENDS MICROBREWERY
      </div>
      <div className="flex gap-6">
        <span className="font-serif text-stone-600 text-xs tracking-widest">
          Privacy
        </span>
        <span className="font-serif text-stone-600 text-xs tracking-widest">
          Terms
        </span>
        <span className="font-serif text-stone-600 text-xs tracking-widest">
          Heritage
        </span>
        <span className="font-serif text-stone-600 text-xs tracking-widest">
          Contact
        </span>
      </div>
      <div className="font-serif text-xs tracking-widest text-stone-600 text-center">
        © 2024 LEGENDS MICROBREWERY. CRAFTED FOR EXCELLENCE.
      </div>
    </footer>
  );
}
