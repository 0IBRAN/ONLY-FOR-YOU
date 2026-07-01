import { useState } from "react";
import { RomanticBackground } from "./RomanticBackground";

export function WelcomeScreen({ onOpen }: { onOpen: () => void }) {
  const [leaving, setLeaving] = useState(false);

  const handle = () => {
    setLeaving(true);
    setTimeout(onOpen, 900);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center px-6 transition-all duration-700 ${
        leaving ? "opacity-0 scale-110 blur-xl" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse at center, oklch(0.18 0.08 340) 0%, oklch(0.05 0.01 320) 80%)",
      }}
    >
      <RomanticBackground density={24} />

      <div className="relative z-10 text-center max-w-2xl glass-pink rounded-3xl px-8 py-16 md:px-16 md:py-20 glow-pink animate-pulse-glow">
        <p className="font-script text-3xl md:text-4xl text-gradient-romantic mb-4">
          for you, my jaanu
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-light leading-tight mb-6">
          Happy Birthday 
          <br />
          <span className="shimmer-gold italic">My Love</span> ❤️
        </h1>
        <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-md mx-auto leading-relaxed">
          This little corner of the internet was made only for you.
        </p>
        <button onClick={handle} className="btn-luxe text-base md:text-lg">
          Open Your Surprise ✨
        </button>
      </div>
    </div>
  );
}
