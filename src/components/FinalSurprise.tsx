import { useState, useRef } from "react";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";

const MUSIC_URL = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-piano-amp-strings-11329.mp3";

export function FinalSurprise() {
  const [opened, setOpened] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const fireworks = () => {
    const duration = 5000;
    const end = Date.now() + duration;
    const colors = ["#ff4d8b", "#ffc857", "#ffffff", "#ff7eb9"];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.8 },
        colors,
        shapes: ["circle"],
        scalar: 1.2,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.8 },
        colors,
        shapes: ["circle"],
        scalar: 1.2,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    // Heart confetti burst
    const heart = confetti.shapeFromText({ text: "❤️", scalar: 2 });
    setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 100,
        origin: { y: 0.6 },
        shapes: [heart],
        scalar: 2,
      });
    }, 300);

    // Big finale
    setTimeout(() => {
      confetti({
        particleCount: 200,
        spread: 160,
        origin: { y: 0.5 },
        colors,
      });
    }, 1500);
  };

  const handle = () => {
    setOpened(true);
    fireworks();
    if (!audioRef.current) {
      audioRef.current = new Audio(MUSIC_URL);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.4;
    }
    audioRef.current.play().catch(() => {});
  };

  return (
    <section id="surprise" className="relative py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        {!opened ? (
          <>
            <p className="font-script text-2xl text-gradient-romantic mb-4">one last thing...</p>
            <h2 className="font-display text-4xl md:text-6xl font-light mb-12">
              I saved the best for last
            </h2>
            <button
              onClick={handle}
              className="btn-luxe text-lg md:text-xl px-12 py-6 animate-pulse-glow"
            >
              <Heart className="w-5 h-5 fill-current" />
              Click For Your Final Surprise
              <Heart className="w-5 h-5 fill-current" />
            </button>
          </>
        ) : (
          <div className="glass-pink rounded-3xl p-10 md:p-16 glow-pink animate-in fade-in zoom-in-95 duration-1000">
            <p className="font-script text-3xl md:text-4xl text-gradient-romantic leading-relaxed mb-10">
              Thank you for your beautiful smile, my love. 
Your smile has always been one of my favorite things in this world. It brings happiness, peace, and warmth to my heart in a way no one else can. 
I hope your birthday is as beautiful, kind, and special as you are. May your day be filled with love, laughter, and all the happiness you deserve. 
And always remember, your Ibran will always love you more than you can ever imagine—much more than you could ever think. 
Happy Birthday , sweetheart.  
            </p>

            <div className="h-px bg-gradient-to-r from-transparent via-pink to-transparent my-10" />

            <h3 className="font-display text-5xl md:text-7xl shimmer-gold italic mb-4">
              I Love You
            </h3>
            <p className="font-script text-3xl text-pink-soft">forever & always ❤️</p>
          </div>
        )}
      </div>
    </section>
  );
}
