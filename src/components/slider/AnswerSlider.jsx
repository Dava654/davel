import { motion } from "framer-motion";

const getSliderExpression = (id, value, min, max) => {
  const percent = ((value - min) / (max - min)) * 100;
  
  if (id === "sayang") {
    if (value === 0) return "💔";
    if (percent < 30) return "🥺";
    if (percent < 60) return "😊";
    if (percent < 90) return "🥰";
    return "👑💖";
  }
  
  if (id === "asik") {
    if (percent < 35) return "🥱";
    if (percent < 65) return "🙂";
    if (percent < 90) return "😎";
    return "🥳";
  }
  
  if (id === "ngeselin") {
    if (percent < 30) return "😇";
    if (percent < 60) return "😜";
    if (percent < 85) return "😤";
    return "👹";
  }
  
  if (id === "suka") {
    if (percent < 30) return "😶";
    if (percent < 60) return "💕";
    if (percent < 85) return "💑";
    return "💍💖";
  }
  
  return "😊";
};

// Satu slider pertanyaan (FR-29/FR-30). Config (label, min, max, unit) dari content/questions.js.
export default function AnswerSlider({ question, value, onChange }) {
  const percent = ((value - question.min) / (question.max - question.min)) * 100;
  const emoji = getSliderExpression(question.id, value, question.min, question.max);

  return (
    <div className="flex items-center gap-3 w-full bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-white/40 shadow-sm">
      {/* Expression Avatar */}
      <motion.div
        key={emoji}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex h-11 w-11 shrink-0 select-none items-center justify-center rounded-full bg-white text-2xl shadow-sm border border-pink-50"
      >
        {emoji}
      </motion.div>

      {/* Slider Controls */}
      <div className="flex-grow flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <label htmlFor={question.id} className="text-xs font-semibold text-davel-ink">
            {question.label}
          </label>
          <motion.span
            key={value}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            className="font-display text-xs font-bold text-davel-rose"
          >
            {value}
            {question.unit}
          </motion.span>
        </div>
        <input
          id={question.id}
          type="range"
          min={question.min}
          max={question.max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-1.5 w-full appearance-none rounded-full bg-davel-lavender accent-davel-rose cursor-pointer"
          style={{
            background: `linear-gradient(to right, var(--color-davel-rose) ${percent}%, var(--color-davel-lavender) ${percent}%)`,
          }}
        />
      </div>
    </div>
  );
}
