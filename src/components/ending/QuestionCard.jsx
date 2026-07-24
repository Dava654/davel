import { useState } from "react";
import { motion } from "framer-motion";
import FleeButton from "./FleeButton";
import { endingQuestion } from "../../content/questions";

// Scene 6: pertanyaan penutup dengan tombol "Iya" normal dan "Engga" yang kabur (FR-24).
export default function QuestionCard({ onYes }) {
  const [expression, setExpression] = useState("🥺✧");

  const handleFlee = () => {
    const reactions = ["😭💦", "😤🔥", "💔✧", "😢🌧️", "🙃💫", "😾🐾", "🥀💧"];
    const randomIdx = Math.floor(Math.random() * reactions.length);
    setExpression(reactions[randomIdx]);
  };

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      {/* Sparkle Accents */}
      <span className="absolute top-[12%] left-[8%] text-2xl animate-sparkle select-none z-0">✧</span>
      <span className="absolute top-[18%] right-[10%] text-xl animate-float select-none z-0">🌸</span>
      <span className="absolute bottom-[15%] left-[12%] text-lg animate-wiggle select-none z-0">🎀</span>
      <span className="absolute bottom-[20%] right-[8%] text-2xl animate-sparkle select-none z-0">💫</span>

      <div className="w-full max-w-sm rounded-[2rem] border-2 border-white/60 bg-white/35 p-8 text-center backdrop-blur-2xl shadow-[0_8px_40px_0_rgba(255,79,148,0.25)] flex flex-col items-center gap-6 z-10">
        {/* Dynamic Expression Badge */}
        <div className="relative">
          <div className="flex h-22 w-22 items-center justify-center rounded-full bg-gradient-to-br from-davel-pink to-davel-rose/40 text-4xl shadow-lg border-2 border-white/70 animate-float">
            {expression}
          </div>
          <span className="absolute -top-1 -right-2 text-sm animate-sparkle">⭐</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-white drop-shadow-[0_2px_8px_rgba(255,79,148,0.4)] leading-relaxed italic" style={{ fontFamily: "var(--font-serif)" }}
        >
          {endingQuestion.text}
        </motion.h2>

        <div className="relative flex w-full items-center justify-center gap-4 mt-2">
          <motion.button
            type="button"
            onClick={onYes}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full bg-davel-rose px-6 py-3 font-display font-semibold text-white shadow-md hover:bg-opacity-95 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            {endingQuestion.yesLabel}
          </motion.button>
          <FleeButton label={endingQuestion.noLabel} onFlee={handleFlee} />
        </div>
      </div>
    </div>
  );
}
