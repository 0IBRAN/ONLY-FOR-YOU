import { useEffect, useRef, useState } from "react";

const LETTER = `My Dearest Love,

Today is one of the most special days for me because it's the birthday of the most beautiful person in my life. You are not only an amazing girlfriend, but also a wonderful daughter, a caring sister, and a true friend. Everyone around you loves you because of the kind, genuine, and loving person you are. Your presence brings happiness to the people who know you, and that's something truly special. ❤️

Your beauty is beyond words, but what makes you truly beautiful is your heart. Your kindness, your personality, your smile, and the way you care for others make you perfect in my eyes. For me, you are everything I could ever ask for, and I feel incredibly lucky to have you in my life. ✨❤️

On your birthday, I pray that your life is always filled with happiness, love, success, and peace. I hope you never have to face sadness alone and that every dream you have finds its way to you. May you always be surrounded by people who love, respect, and cherish you, because you deserve nothing less. ❤️

Thank you for being part of my life, for all the beautiful memories we've shared, and for making my days brighter just by being yourself. No matter what happens, I will always care about you and wish the very best for you. ❤️

Happy Birthday, my jaanu. 🎂❤️
May your smile never fade, may your heart always stay happy, and may this year bring you more joy than ever before.

I love you so much, today and always. ❤️♾️ 🥀✨
❤️`;

export function LoveLetter() {
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          let i = 0;
          const id = setInterval(() => {
            i++;
            setText(LETTER.slice(0, i));
            if (i >= LETTER.length) {
              clearInterval(id);
              setDone(true);
            }
          }, 28);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="letter" ref={ref} className="relative py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
          <p className="font-script text-2xl text-gradient-romantic mb-3">a letter just for you</p>
          <h2 className="font-display text-4xl md:text-5xl font-light leading-tight">
            To The Most Beautiful Girl
            <br />In My Life ❤️
          </h2>
        </header>

        <div className="glass-pink rounded-3xl p-8 md:p-14 glow-pink relative overflow-hidden">
          <div className="absolute top-4 right-6 font-script text-6xl text-pink/20">"</div>
          <pre className="font-script text-2xl md:text-3xl leading-relaxed whitespace-pre-wrap text-foreground/90 min-h-[400px]">
            {text}
            {!done && <span className="cursor-blink text-pink">|</span>}
          </pre>
        </div>
      </div>
    </section>
  );
}
