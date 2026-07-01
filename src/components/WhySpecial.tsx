import { Smile, Heart, Music, Eye, HandHeart, Sparkles } from "lucide-react";

const REASONS = [
  { icon: Smile, title: "Your Smile", text: "It could light up the darkest of my days." },
  { icon: HandHeart, title: "Your Kindness", text: "The way you care for everyone, effortlessly." },
  { icon: Music, title: "Your Voice", text: "My favorite sound in the entire world." },
  { icon: Eye, title: "Your Eyes", text: "I could get lost in them, every single time." },
  { icon: Heart, title: "Your Support", text: "You make me believe I can do anything." },
  { icon: Sparkles, title: "Everything Else", text: "Every little thing that makes you, you." },
];

export function WhySpecial() {
  return (
    <section id="why" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-20">
          <p className="font-script text-2xl text-gradient-romantic mb-3">a thousand reasons</p>
          <h2 className="font-display text-5xl md:text-6xl font-light">Why You're <em className="shimmer-gold">Special</em></h2>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className="group relative glass-pink rounded-2xl p-8 hover:-translate-y-2 transition-all duration-500 hover:glow-pink overflow-hidden"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                   style={{ background: "radial-gradient(circle at top, oklch(0.75 0.2 350 / 20%), transparent 70%)" }} />
              <div className="relative">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 bg-gradient-to-br from-pink/30 to-accent/20 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-pink-soft" />
                </div>
                <h3 className="font-display text-2xl mb-2">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
