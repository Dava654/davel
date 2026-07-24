import { motion } from "framer-motion";

// Amplop tertutup dengan tombol "Buka Surat" (FR-4). Animasi buka saat ditekan (FR-5).
export default function Envelope({ onOpen }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6">
      <motion.div
        initial={{ rotate: -2 }}
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="flex h-40 w-56 items-center justify-center rounded-lg bg-davel-pink shadow-lg sm:h-48 sm:w-64"
      >
        <span className="text-5xl">💌</span>
      </motion.div>
      <motion.button
        type="button"
        onClick={onOpen}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="rounded-full bg-davel-rose px-6 py-3 font-display font-semibold text-davel-white shadow-md"
      >
        Buka Surat
      </motion.button>
    </div>
  );
}
