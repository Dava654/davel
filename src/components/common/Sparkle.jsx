import { motion } from "framer-motion";

// Elemen ambient/floating kecil (S10.1). Diletakkan sebagai dekorasi background,
// jumlahnya dikurangi di mobile untuk performa (S13 Responsive Design).
export default function Sparkle({ className = "", delay = 0 }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none select-none text-davel-rose ${className}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: [0, 1, 0], scale: [0.6, 1, 0.6] }}
      transition={{ duration: 2.4, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      ✨
    </motion.span>
  );
}
