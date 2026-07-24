import { motion } from "framer-motion";

// Gen Z floating decorations — sparkles, stars, hearts, bows, flowers ✧
const GEN_Z_EMOJIS = ["✧", "♡", "☆", "✿", "🎀", "💖", "⭐", "🌸", "💕", "✨", "🦋", "🍓"];

export default function FloatingHearts({ count = 8 }) {
  const items = Array.from({ length: count });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((_, i) => {
        const emoji = GEN_Z_EMOJIS[i % GEN_Z_EMOJIS.length];
        const size = 14 + (i % 4) * 5;
        const left = (i * 89 + 13) % 100;
        const duration = 7 + (i % 5) * 1.5;

        return (
          <motion.span
            key={i}
            className="absolute select-none"
            style={{
              left: `${left}%`,
              fontSize: `${size}px`,
              filter: "drop-shadow(0 0 4px rgba(255,105,180,0.3))",
            }}
            initial={{ y: "115%", opacity: 0, rotate: 0 }}
            animate={{
              y: "-15%",
              opacity: [0, 0.9, 0.9, 0],
              rotate: [0, 15, -15, 0],
              x: [0, (i % 2 === 0 ? 20 : -20), 0],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              delay: i * 0.9,
              ease: "linear",
            }}
          >
            {emoji}
          </motion.span>
        );
      })}
    </div>
  );
}
