import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Sapaan bertahap Gen Z ✧ — sapaan -> ucapan ulang tahun -> ucapan anniversary.
// Tap-to-continue di tiap baris (FR-3).
const GREETING_LINES = [
  "HALOOO CAYANGKUU CINTAKUUU 💖",
  "CELAMATT ULANG TAHUN CAYANGGG 🎂",
  "happy anniversary sayang",
];

const ICONS = ["💖", "🎂", "💍"];
const SUB_ICONS = ["🥺", "🎀", "✨"];

export default function OpeningGreeting({ onDone }) {
  const [index, setIndex] = useState(0);

  const handleTap = () => {
    if (index < GREETING_LINES.length - 1) {
      setIndex((i) => i + 1);
    } else {
      onDone?.();
    }
  };

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      {/* Sparkle decorations around the card */}
      <span className="absolute top-[15%] left-[10%] text-2xl animate-sparkle select-none">
        ✧
      </span>
      <span className="absolute top-[20%] right-[12%] text-xl animate-float select-none">
        🌸
      </span>
      <span className="absolute bottom-[18%] left-[15%] text-lg animate-wiggle select-none">
        🎀
      </span>
      <span className="absolute bottom-[25%] right-[10%] text-2xl animate-sparkle select-none">
        ⭐
      </span>

      <button
        type="button"
        onClick={handleTap}
        className="relative z-10 w-full max-w-sm overflow-hidden rounded-[2rem] border-2 border-white/60 bg-white/35 p-8 text-center backdrop-blur-2xl shadow-[0_8px_40px_0_rgba(255,79,148,0.25)] transition-all duration-300 hover:scale-[1.03] active:scale-98 cursor-pointer"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.85, y: 20, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20, rotate: 3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center gap-5"
          >
            {/* Kawaii Character Badge */}
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-davel-pink to-davel-rose/40 text-4xl shadow-lg border-2 border-white/70 animate-float">
                {ICONS[index]}
              </div>
              <span className="absolute -top-1 -right-1 text-lg animate-sparkle">
                {SUB_ICONS[index]}
              </span>
            </div>

            {/* Greeting Text */}
            <h1
              className="text-2xl font-bold leading-relaxed text-white drop-shadow-[0_2px_8px_rgba(255,79,148,0.4)] sm:text-3xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {GREETING_LINES[index]}
            </h1>
          </motion.div>
        </AnimatePresence>

        {/* Footer Hint */}
        <div className="mt-8 flex items-center justify-center gap-2 text-[11px] font-bold tracking-widest uppercase text-white/80">
          <span className="animate-wiggle">👇</span>
          <span>tappp dicinii cayangkuu~</span>
          <span className="animate-sparkle">💗</span>
        </div>
      </button>
    </div>
  );
}
