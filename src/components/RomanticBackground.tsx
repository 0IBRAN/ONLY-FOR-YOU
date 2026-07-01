import { useEffect, useState } from "react";

interface Particle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  type: "heart" | "sparkle" | "petal";
}

const HEARTS = ["❤️", "💕", "💖", "💗", "💝"];

export function RomanticBackground({ density = 18 }: { density?: number }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const items: Particle[] = Array.from({ length: density }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 12 + Math.random() * 24,
      duration: 12 + Math.random() * 18,
      delay: Math.random() * 20,
      type: Math.random() > 0.5 ? "heart" : Math.random() > 0.5 ? "sparkle" : "petal",
    }));
    setParticles(items);
  }, [density]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Aurora gradients */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl animate-drift"
           style={{ background: "radial-gradient(circle, oklch(0.75 0.2 350 / 60%), transparent 70%)" }} />
      <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl animate-drift"
           style={{ background: "radial-gradient(circle, oklch(0.85 0.14 85 / 60%), transparent 70%)", animationDelay: "2s" }} />
      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl animate-drift"
           style={{ background: "radial-gradient(circle, oklch(0.75 0.2 350 / 60%), transparent 70%)", animationDelay: "4s" }} />

      {/* Stars */}
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={`s${i}`}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Floating hearts */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-float-up"
          style={{
            left: `${p.left}%`,
            bottom: "-50px",
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            filter: "drop-shadow(0 0 8px oklch(0.75 0.2 350 / 60%))",
          }}
        >
          {p.type === "sparkle" ? "✨" : p.type === "petal" ? "🌸" : HEARTS[p.id % HEARTS.length]}
        </div>
      ))}
    </div>
  );
}
