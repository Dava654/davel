import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { sceneTransition } from "../utils/animationVariants";
import { useSceneNavigation } from "../hooks/useSceneNavigation";
import { letterContent } from "../content/letter";
import FloatingHearts from "../components/common/FloatingHearts";

export default function SceneLetter() {
  const [phase, setPhase] = useState("closed"); // "closed" | "opening" | "expanded"
  const [typedLength, setTypedLength] = useState(0);
  const { goToNextScene } = useSceneNavigation();
  const scrollRef = useRef(null);

  const fullLetterText = [
    letterContent.greeting,
    letterContent.paragraphs.join("\n\n"),
    letterContent.signature
  ].join("\n\n");

  const handleOpen = () => {
    setPhase("opening");
    setTimeout(() => {
      setPhase("expanded");
    }, 1600); // Tunggu animasi tutup amplop & kertas meluncur selesai
  };

  useEffect(() => {
    if (phase === "expanded") {
      if (typedLength >= fullLetterText.length) return;
      const timer = setTimeout(() => {
        setTypedLength((l) => l + 1);
      }, 25); // Kecepatan pengetikan karakter
      return () => clearTimeout(timer);
    }
  }, [phase, typedLength, fullLetterText.length]);

  // Scroll otomatis ke bawah saat teks diketik
  useEffect(() => {
    if (phase === "expanded") {
      scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [typedLength, phase]);

  return (
    <motion.div
      {...sceneTransition}
      className="relative flex h-full w-full items-center justify-center bg-transparent p-6"
    >
      <FloatingHearts count={8} />

      <AnimatePresence mode="wait">
        {phase === "closed" && (
          <motion.div
            key="closed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Sealed Envelope */}
            <motion.div
              initial={{ rotate: -2 }}
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex h-40 w-60 cursor-pointer items-center justify-center rounded-2xl bg-white border-2 border-pink-100 shadow-xl sm:h-44 sm:w-68"
              onClick={handleOpen}
            >
              {/* Back Flap Design */}
              <div className="absolute inset-0 rounded-2xl bg-pink-50/50"></div>
              {/* Envelope Flap triangles */}
              <div className="absolute inset-0 rounded-2xl border-b-[80px] border-b-davel-pink/40 border-x-[120px] border-x-transparent sm:border-b-[88px] sm:border-x-[136px]"></div>
              
              {/* Red Seal */}
              <motion.div
                whileHover={{ scale: 1.15 }}
                className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-davel-rose text-2xl shadow-md border border-white/50"
              >
                ❤️
              </motion.div>
            </motion.div>
            
            <button
              type="button"
              onClick={handleOpen}
              className="rounded-full bg-davel-rose px-6 py-3 font-display font-semibold text-white shadow-md hover:bg-opacity-90 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Buka Surat ➔
            </button>
          </motion.div>
        )}

        {phase === "opening" && (
          <motion.div
            key="opening"
            exit={{ opacity: 0 }}
            className="relative flex h-44 w-68 items-center justify-center"
          >
            {/* Envelope Body */}
            <div className="absolute inset-0 rounded-2xl bg-[#FFE5EC] border border-pink-100 shadow-xl overflow-hidden">
              {/* Inner container */}
              <div className="absolute inset-0 border-b-[88px] border-b-[#ffd4e0] border-x-[136px] border-x-transparent"></div>
            </div>

            {/* Letter Paper sliding up */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: -70, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
              className="absolute left-6 right-6 bottom-4 top-4 rounded-xl bg-white shadow-md border-2 border-dashed border-davel-rose/20 z-10 flex flex-col items-center justify-center p-3 text-center"
            >
              <div className="h-1 w-12 bg-davel-pink rounded-full mb-1"></div>
              <div className="h-1 w-16 bg-davel-pink/60 rounded-full mb-2"></div>
              <span className="text-xl">💌</span>
            </motion.div>

            {/* Top Flap rotating open */}
            <motion.div
              initial={{ scaleY: 1 }}
              animate={{ scaleY: -1, y: -22 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-x-0 top-0 h-22 origin-top bg-[#ffccd5]"
              style={{ clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)" }}
            />
          </motion.div>
        )}

        {phase === "expanded" && (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center w-full max-w-sm"
          >
            {/* Beautiful Framed Paper Letter Card */}
            <div className="relative w-full rounded-[2rem] border-8 border-double border-davel-rose/40 bg-[#FFFDFB] shadow-2xl p-6 md:p-8 flex flex-col h-[65vh]">
              {/* Paper line decorations */}
              <div className="absolute inset-4 pointer-events-none rounded-xl border border-davel-pink/15"></div>

              {/* Scrollable Text Container */}
              <div className="flex-1 overflow-y-auto pr-1 pb-4 scrollbar-thin scrollbar-thumb-pink-200">
                <p className="whitespace-pre-line text-base md:text-lg leading-relaxed text-davel-ink" style={{ fontFamily: "var(--font-handwritten)" }}>
                  {fullLetterText.slice(0, typedLength)}
                  {typedLength < fullLetterText.length && (
                    <span className="inline-block w-1.5 h-4 ml-0.5 bg-davel-rose animate-pulse" />
                  )}
                </p>
                <div ref={scrollRef} />
              </div>
              
              {/* Action Button once typing finishes */}
              {typedLength >= fullLetterText.length && (
                <motion.button
                  type="button"
                  onClick={goToNextScene}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileTap={{ scale: 0.96 }}
                  className="mt-4 w-full rounded-xl bg-davel-rose py-3 font-display font-semibold text-white shadow-md hover:bg-opacity-90 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  Lanjut ➔
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
