import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CORRECT_PIN = "101206";
const MAX_DIGITS = 6;

// Emoji reactions for wrong attempts
const WRONG_REACTIONS = [
  { emoji: "😂", text: "SALAHH WOIII! Clue: tanggal lahir pacarmu 😏" },
  { emoji: "🤡", text: "IHH PARAHH Tanggal lahir pacarmu woi! 🎂" },
  { emoji: "💀", text: "ISH masa tanggal lahir cowomu aja lupaaa?? 😭" },
  { emoji: "🫠", text: "uda berapa kali loh salah ngisinya: DD/MM/YY 🗓️" },
  { emoji: "😤", text: "SEDIH BEGETEEE 😢" },
  { emoji: "🤦", text: "NDA TAU TANGGAL LAHIR AKU?!?!" },
  { emoji: "👻", text: "PARAHH 💔" },
];

// Floating emoji pool
const FLOATING_EMOJIS = [
  "💖",
  "🌸",
  "✨",
  "🦋",
  "🎀",
  "💕",
  "🌈",
  "⭐",
  "🍰",
  "🧸",
  "💐",
  "🎪",
];

function FloatingEmoji({ emoji, delay, left }) {
  return (
    <motion.div
      className="pointer-events-none absolute text-2xl select-none"
      style={{ left: `${left}%`, bottom: -40 }}
      initial={{ y: 0, opacity: 0, rotate: 0 }}
      animate={{
        y: -800,
        opacity: [0, 1, 1, 0],
        rotate: [0, 15, -15, 10, 0],
      }}
      transition={{
        duration: 8 + Math.random() * 4,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    >
      {emoji}
    </motion.div>
  );
}

function PinDot({ filled, index }) {
  return (
    <motion.div
      className={`h-4 w-4 rounded-full border-2 transition-colors duration-200 ${
        filled
          ? "border-davel-pink-hot bg-davel-pink-hot shadow-[0_0_12px_rgba(255,105,180,0.6)]"
          : "border-davel-pink-hot/40 bg-transparent"
      }`}
      animate={filled ? { scale: [1, 1.3, 1] } : {}}
      transition={{ duration: 0.2 }}
      key={index}
    />
  );
}

function PinButton({ value, onClick, children }) {
  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      whileHover={{ scale: 1.08 }}
      onClick={() => onClick(value)}
      className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 font-display text-xl font-bold text-davel-ink shadow-md backdrop-blur-sm transition-colors hover:bg-davel-pink/40 active:bg-davel-pink-hot/30"
    >
      {children || value}
    </motion.button>
  );
}

export default function PinLockScreen({ onUnlock }) {
  const [pin, setPin] = useState("");
  const [wrongCount, setWrongCount] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [showReaction, setShowReaction] = useState(false);
  const [currentReaction, setCurrentReaction] = useState(null);
  const [unlocking, setUnlocking] = useState(false);

  const handleDigit = useCallback(
    (digit) => {
      if (unlocking || pin.length >= MAX_DIGITS) return;

      const newPin = pin + digit;
      setPin(newPin);

      if (newPin.length === MAX_DIGITS) {
        // Check PIN after small delay for UX
        setTimeout(() => {
          if (newPin === CORRECT_PIN) {
            // ✅ Correct!
            setUnlocking(true);
            setTimeout(() => onUnlock(), 1200);
          } else {
            // ❌ Wrong!
            setShaking(true);
            const reactionIndex = wrongCount % WRONG_REACTIONS.length;
            setCurrentReaction(WRONG_REACTIONS[reactionIndex]);
            setShowReaction(true);
            setWrongCount((c) => c + 1);

            setTimeout(() => {
              setShaking(false);
              setPin("");
            }, 600);

            setTimeout(() => {
              setShowReaction(false);
            }, 3500);
          }
        }, 300);
      }
    },
    [pin, wrongCount, unlocking, onUnlock],
  );

  const handleDelete = useCallback(() => {
    if (unlocking) return;
    setPin((prev) => prev.slice(0, -1));
  }, [unlocking]);

  return (
    <motion.div
      className="bg-genz-pink fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Floating emoji background */}
      <div className="absolute inset-0 overflow-hidden">
        {FLOATING_EMOJIS.map((emoji, i) => (
          <FloatingEmoji
            key={i}
            emoji={emoji}
            delay={i * 0.8}
            left={5 + ((i * 8) % 90)}
          />
        ))}
      </div>

      {/* Lock content */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-6"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Lock emoji & title */}
        <motion.div
          className="flex flex-col items-center gap-2"
          animate={unlocking ? { y: -20, opacity: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="text-6xl"
            animate={
              unlocking
                ? { rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] }
                : { y: [0, -6, 0] }
            }
            transition={
              unlocking
                ? { duration: 0.5 }
                : { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }
          >
            {unlocking ? "🔓" : "🔒"}
          </motion.div>

          <h1 className="font-display text-2xl font-bold text-davel-ink">
            {unlocking ? "Welcome Sayang! 💖" : "MASUKINN PINYA DULU YAWW"}
          </h1>
          <p className="font-body text-sm text-davel-ink-soft">
            {unlocking ? "Masuk ke dunia kita ✨" : "tebak pinn xixixi"}
          </p>
        </motion.div>

        {/* PIN dots */}
        <motion.div
          className="flex gap-3"
          animate={shaking ? { x: [0, -12, 12, -12, 12, -6, 6, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          {Array.from({ length: MAX_DIGITS }).map((_, i) => (
            <PinDot key={i} index={i} filled={i < pin.length} />
          ))}
        </motion.div>

        {/* Wrong reaction popup (Centered Modal Card) */}
        <AnimatePresence>
          {showReaction && currentReaction && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/15 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ type: "spring", damping: 15 }}
                className="flex flex-col items-center gap-3 rounded-3xl bg-white/95 p-6 shadow-2xl border-2 border-davel-pink-hot/30 text-center max-w-[280px]"
              >
                <span className="text-5xl animate-bounce select-none">{currentReaction.emoji}</span>
                <p className="font-body text-sm font-semibold text-davel-ink leading-relaxed">
                  {currentReaction.text}
                </p>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowReaction(false)}
                  className="mt-2 rounded-full bg-davel-pink-hot px-5 py-1.5 text-xs font-bold text-white shadow-md cursor-pointer hover:bg-opacity-95"
                >
                  Coba Lagi 🥺
                </motion.button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Unlocking animation */}
        <AnimatePresence>
          {unlocking && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.5, 1], opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="flex gap-1 text-4xl">
                {["🎉", "💖", "🎊"].map((e, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.3 }}
                  >
                    {e}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Number pad */}
        <motion.div
          className="mt-4 flex flex-col items-center gap-3"
          animate={unlocking ? { opacity: 0, y: 20 } : {}}
          transition={{ duration: 0.4 }}
        >
          {/* Row 1: 1, 2, 3 */}
          <div className="flex gap-4">
            <PinButton value="1" onClick={handleDigit} />
            <PinButton value="2" onClick={handleDigit} />
            <PinButton value="3" onClick={handleDigit} />
          </div>
          {/* Row 2: 4, 5, 6 */}
          <div className="flex gap-4">
            <PinButton value="4" onClick={handleDigit} />
            <PinButton value="5" onClick={handleDigit} />
            <PinButton value="6" onClick={handleDigit} />
          </div>
          {/* Row 3: 7, 8, 9 */}
          <div className="flex gap-4">
            <PinButton value="7" onClick={handleDigit} />
            <PinButton value="8" onClick={handleDigit} />
            <PinButton value="9" onClick={handleDigit} />
          </div>
          {/* Row 4: empty, 0, delete */}
          <div className="flex gap-4">
            <div className="h-16 w-16" />
            <PinButton value="0" onClick={handleDigit} />
            <PinButton value="⌫" onClick={handleDelete}>
              <span className="text-lg">⌫</span>
            </PinButton>
          </div>
        </motion.div>

        {/* Fun hint at bottom */}
        <motion.p
          className="mt-2 text-center font-handwritten text-base text-davel-ink-soft/60"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {wrongCount >= 3
            ? "💡 Psst... format: DDMMYY"
            : "cemangat buka pinnya"}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
