import { useState } from "react";
import { Heart, Check } from "lucide-react";

const QUESTIONS = [
  {
    q: "Where did we first meet?",
    options: ["A coffee shop", "Through friends", "That magical place ❤️", "A random encounter"],
    correct: 2,
    response: "Yes! That place will always be ours.",
  },
  {
    q: "What's our favorite memory?",
    options: ["Our first trip", "That quiet evening", "Every single one with you ❤️", "The rainy day"],
    correct: 2,
    response: "Every moment with you is my favorite.",
  },
  {
    q: "Who loves the other more?",
    options: ["You do 💕", "I do, by a million ❤️", "It's a tie", "Impossible to measure"],
    correct: 1,
    response: "I'll always love you a little more. Always.",
  },
];

export function Quiz() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const q = QUESTIONS[idx];

  const pick = (i: number) => {
    setPicked(i);
    setTimeout(() => {
      if (idx + 1 < QUESTIONS.length) {
        setIdx(idx + 1);
        setPicked(null);
      } else {
        setDone(true);
      }
    }, 1800);
  };

  return (
    <section id="quiz" className="relative py-28 px-6">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-12">
          <p className="font-script text-2xl text-gradient-romantic mb-3">just for fun</p>
          <h2 className="font-display text-5xl md:text-6xl font-light">Memory <em className="shimmer-gold">Quiz</em></h2>
        </header>

        <div className="glass-pink rounded-3xl p-8 md:p-12 glow-pink min-h-[400px] flex flex-col justify-center">
          {!done ? (
            <>
              <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Question {idx + 1} / {QUESTIONS.length}</p>
              <h3 className="font-display text-3xl md:text-4xl mb-8">{q.q}</h3>

              <div className="space-y-3">
                {q.options.map((opt, i) => {
                  const isPicked = picked === i;
                  const showResult = picked !== null;
                  return (
                    <button
                      key={opt}
                      onClick={() => picked === null && pick(i)}
                      disabled={picked !== null}
                      className={`w-full text-left p-4 rounded-xl glass border transition-all duration-300 ${
                        isPicked
                          ? "border-pink glow-pink bg-pink/10"
                          : showResult
                          ? "opacity-40"
                          : "hover:border-pink/50 hover:translate-x-1"
                      }`}
                    >
                      <span className="flex items-center justify-between">
                        <span>{opt}</span>
                        {isPicked && <Heart className="w-5 h-5 fill-pink text-pink" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <p className="font-script text-2xl text-center mt-6 text-gradient-romantic animate-in fade-in slide-in-from-bottom-2">
                  {q.response}
                </p>
              )}
            </>
          ) : (
            <div className="text-center">
              <Check className="w-16 h-16 mx-auto mb-4 text-pink" />
              <h3 className="font-display text-4xl mb-3">Perfect Score 💕</h3>
              <p className="font-script text-2xl text-gradient-romantic">
                Because we know each other by heart.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
