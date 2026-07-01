import { useEffect, useState } from "react";

function getTarget() {
  const now = new Date();
  const year = now.getMonth() > 6 || (now.getMonth() === 6 && now.getDate() > 22) ? now.getFullYear() + 1 : now.getFullYear();
  return new Date(year, 6, 22, 0, 0, 0).getTime();
}

function calc(target: number) {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown() {
  const [target] = useState(getTarget);
  const [t, setT] = useState(() => calc(target));

  useEffect(() => {
    const id = setInterval(() => setT(calc(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items = [
    { label: "Days", value: t.days },
    { label: "Hours", value: t.hours },
    { label: "Minutes", value: t.minutes },
    { label: "Seconds", value: t.seconds },
  ];

  return (
    <section id="countdown" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-script text-2xl text-gradient-romantic mb-3">counting down to</p>
        <h2 className="font-display text-5xl md:text-6xl font-light mb-4">
          Your <em className="shimmer-gold">Special Day</em>
        </h2>
        <p className="text-muted-foreground mb-14">July 22 — the day the world got luckier</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {items.map((it) => (
            <div key={it.label} className="glass-pink rounded-2xl p-6 md:p-10 glow-pink animate-pulse-glow"
                 style={{ animationDelay: `${Math.random() * 2}s` }}>
              <div className="font-display text-5xl md:text-7xl font-light shimmer-gold tabular-nums">
                {String(it.value).padStart(2, "0")}
              </div>
              <div className="text-xs md:text-sm tracking-[0.3em] uppercase text-muted-foreground mt-3">
                {it.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
