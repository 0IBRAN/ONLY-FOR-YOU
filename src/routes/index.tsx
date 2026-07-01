import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { RomanticBackground } from "@/components/RomanticBackground";
import { OurStory } from "@/components/OurStory";
import { WhySpecial } from "@/components/WhySpecial";
import { Gallery } from "@/components/Gallery";
import { LoveLetter } from "@/components/LoveLetter";
import { Countdown } from "@/components/Countdown";
import { Quiz } from "@/components/Quiz";
import { FinalSurprise } from "@/components/FinalSurprise";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday My Love ❤️" },
      { name: "description", content: "A luxury digital love letter — made only for you." },
    ],
  }),
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <RomanticBackground density={14} />

      {!opened && <WelcomeScreen onOpen={() => setOpened(true)} />}

      <div className={`relative z-10 transition-opacity duration-1000 ${opened ? "opacity-100" : "opacity-0"}`}>
        <header className="pt-32 pb-10 text-center px-6">
          <p className="font-script text-3xl text-gradient-romantic mb-3">welcome, beautiful</p>
          <h1 className="font-display text-6xl md:text-8xl font-light leading-none">
            Happy <em className="shimmer-gold">Birthday</em>
          </h1>
          <p className="mt-5 text-muted-foreground max-w-md mx-auto">
            Scroll gently — every section was made with love.
          </p>
        </header>

        <OurStory />
        <WhySpecial />
        <Gallery />
        <LoveLetter />
        <Countdown />
        <Quiz />
        <FinalSurprise />

        <footer className="relative py-16 px-6 text-center border-t border-border/30">
          <p className="font-script text-2xl text-gradient-romantic">
            Made with love, just for you ❤️
          </p>
          <p className="text-xs text-muted-foreground mt-2 tracking-widest uppercase">
            forever & always
          </p>
        </footer>
      </div>
    </main>
  );
}
