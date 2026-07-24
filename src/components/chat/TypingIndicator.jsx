import { motion } from "framer-motion";

// Indikator "sedang mengetik" sebelum bubble muncul (FR-16).
export default function TypingIndicator() {
  return (
    <div className="flex w-fit items-center gap-1 rounded-2xl bg-davel-white px-4 py-3 shadow-sm">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-davel-ink-soft"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}
