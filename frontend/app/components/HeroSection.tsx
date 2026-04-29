import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative h-[397px] w-full flex flex-col items-center justify-end pb-12 px-6 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/craousal.jpg"
          alt="Legends Microbrewery interior"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
      </div>
      <div className="relative z-10 text-center space-y-2">
        <p className="font-label-sm text-[#D4AF37] uppercase tracking-[0.3em]">
          Excellence Since 1924
        </p>
        <h2 className="font-headline-xl text-[#D4AF37] leading-tight gold-glow-text">
          Your Legacy, Our Craft
        </h2>
        <p className="font-body-lg text-stone-400 max-w-xs mx-auto">
          Tell us about your experience in the Great Hall.
        </p>
      </div>
    </section>
  );
}
