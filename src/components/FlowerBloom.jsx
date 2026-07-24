import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiPlay } from "react-icons/hi2";
import { useAudioPlayer } from "../hooks/useAudioPlayer";
import { songs } from "../content/songs";

// Particles that pop when the flower blooms
function Sparkle({ delay, x, y, size, color }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        left: "50%",
        top: "50%",
      }}
      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
      animate={{
        x,
        y,
        scale: [0, 1.5, 0.5, 0],
        opacity: [1, 1, 0.5, 0],
      }}
      transition={{
        duration: 2.5,
        delay,
        ease: "easeOut",
      }}
    />
  );
}

export default function FlowerBloom({ onComplete }) {
  const [stage, setStage] = useState("bud"); // 'bud' | 'blooming' | 'bloomed'
  const [particles, setParticles] = useState([]);
  const { play } = useAudioPlayer();

  // Generate particle explosion data
  const triggerExplosion = () => {
    const colors = ["#FF69B4", "#FFB6D9", "#FFD700", "#FFF0F5", "#DBC5FF", "#FF8FA3"];
    const newParticles = Array.from({ length: 40 }).map((_, i) => {
      const angle = (i * 360) / 40 + Math.random() * 15;
      const distance = 80 + Math.random() * 150;
      const rad = (angle * Math.PI) / 180;
      return {
        id: i,
        x: Math.cos(rad) * distance,
        y: Math.sin(rad) * distance,
        size: 6 + Math.random() * 12,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.3,
      };
    });
    setParticles(newParticles);
  };

  const handleBloom = () => {
    if (stage !== "bud") return;
    setStage("blooming");
    triggerExplosion();

    // Move to 'bloomed' after the opening animation completes
    setTimeout(() => {
      setStage("bloomed");
    }, 1500);
  };

  // Tidak ada auto-transition — user harus pilih lagu dulu

  // Petals count and layout
  const totalPetals = 8;
  const petalAngles = Array.from({ length: totalPetals }).map((_, i) => (i * 360) / totalPetals);

  return (
    <div className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-gradient-to-b from-[#FFF0F5] to-[#FFD1E6] overflow-hidden select-none">
      {/* Soft background glow */}
      <div className="absolute h-96 w-96 rounded-full bg-pink-300/20 blur-3xl" />

      {/* Floating background petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-20"
            style={{
              left: `${10 + (i * 17) % 80}%`,
              top: `${-10 + (i * 23) % 40}%`,
            }}
            animate={{
              y: [0, 800],
              x: [0, (i % 2 === 0 ? 50 : -50)],
              rotate: [0, 360],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
          >
            🌸
          </motion.div>
        ))}
      </div>

      {/* Interactive Garden / Flower Container */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Flower assembly */}
        <div className="relative h-64 w-64 flex items-center justify-center">
          {/* Particles Explosion */}
          {stage !== "bud" &&
            particles.map((p) => (
              <Sparkle
                key={p.id}
                x={p.x}
                y={p.y}
                size={p.size}
                color={p.color}
                delay={p.delay}
              />
            ))}

          {/* Leaves */}
          <motion.div
            className="absolute origin-bottom-right"
            style={{ bottom: 20, left: 90 }}
            initial={{ scale: 0, rotate: -20 }}
            animate={stage !== "bud" ? { scale: 1, rotate: 0 } : { scale: 0.8 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
              <path
                d="M40 30C25 30 10 20 0 0C10 15 25 20 40 30Z"
                fill="#88D49E"
                stroke="#69B57E"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>
          
          <motion.div
            className="absolute origin-bottom-left"
            style={{ bottom: 45, right: 90 }}
            initial={{ scale: 0, rotate: 20 }}
            animate={stage !== "bud" ? { scale: 1, rotate: 0 } : { scale: 0.8 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          >
            <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
              <path
                d="M0 30C15 30 30 20 40 0C30 15 15 20 0 30Z"
                fill="#88D49E"
                stroke="#69B57E"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>

          {/* Stem */}
          <motion.div
            className="absolute bottom-0 w-2.5 rounded-t-full bg-gradient-to-t from-[#69B57E] to-[#88D49E] border-x border-[#5da572]"
            initial={{ height: 60 }}
            animate={stage !== "bud" ? { height: 110 } : { height: 75 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />

          {/* The Flower Head */}
          <motion.div
            className="absolute z-10 cursor-pointer"
            style={{ bottom: stage !== "bud" ? 100 : 65 }}
            animate={
              stage === "bud"
                ? { y: [0, -4, 0], scale: 1 }
                : stage === "blooming"
                ? { scale: [1, 1.2, 1.1], y: 0 }
                : { y: 0, scale: 1.1 }
            }
            transition={
              stage === "bud"
                ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.8 }
            }
            onClick={handleBloom}
          >
            {/* Shadow under flower */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-3 bg-black/10 blur-sm rounded-full" />

            <div className="relative h-40 w-40 flex items-center justify-center">
              {/* Petals */}
              {petalAngles.map((angle, index) => {
                // When in bud stage, they point mostly up (angle close to 0) and scaled down.
                // When bloomed, they spread radially (angle is the designated angle) and scale up.
                const isEven = index % 2 === 0;
                const budRotation = (angle - 180) * 0.15; // bundle together pointing up
                
                return (
                  <motion.div
                    key={index}
                    className="absolute origin-bottom"
                    style={{
                      bottom: "50%",
                      left: "50%",
                      marginLeft: -25, // Centering petal
                      width: 50,
                      height: 80,
                    }}
                    initial={false}
                    animate={{
                      rotate: stage === "bud" ? budRotation : angle,
                      scale: stage === "bud" ? 0.35 : 1,
                      y: stage === "bud" ? 25 : 0,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: stage === "bud" ? 60 : 70,
                      damping: stage === "bud" ? 12 : 14,
                      delay: stage === "bud" ? 0 : index * 0.05,
                    }}
                  >
                    {/* Petal Shape */}
                    <div
                      className={`w-full h-full rounded-t-full border border-pink-200/50 shadow-md ${
                        isEven
                          ? "bg-gradient-to-b from-[#FF69B4] to-[#FFCBA4]"
                          : "bg-gradient-to-b from-[#FFB6D9] to-[#FF8FA3]"
                      }`}
                      style={{
                        borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                      }}
                    />
                  </motion.div>
                );
              })}

              {/* Center Disk of Flower */}
              <motion.div
                className="absolute z-20 h-12 w-12 rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 border border-amber-400 shadow-inner flex items-center justify-center"
                initial={false}
                animate={{
                  scale: stage === "bud" ? 0.4 : 1,
                }}
                transition={{ type: "spring", stiffness: 80 }}
              >
                {/* Cute smile on the flower center when bloomed */}
                {stage !== "bud" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xs font-bold text-amber-900 select-none"
                  >
                    🌸
                  </motion.div>
                )}
              </motion.div>

              {/* Glowing aura around center */}
              {stage !== "bud" && (
                <motion.div
                  className="absolute z-19 h-20 w-20 rounded-full bg-yellow-300/40 blur-md pointer-events-none"
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                />
              )}
            </div>
          </motion.div>
        </div>

        {/* Dynamic Instructional Text & Music Picker */}
        <div className="mt-6 text-center px-4 w-full max-w-sm">
          <AnimatePresence mode="wait">
            {stage === "bud" && (
              <motion.div
                key="tap-prompt"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center gap-2"
              >
                <p className="font-display text-lg font-bold text-davel-ink">
                  yeyy kebukaa, tapi tunggu bunganya mekar
                </p>
                <p className="font-handwritten text-xl text-davel-pink-hot animate-pulse">
                  tap bunganya ayang
                </p>
              </motion.div>
            )}

            {stage === "blooming" && (
              <motion.div
                key="blooming"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <p className="font-display text-2xl font-black text-davel-rose animate-wiggle">
                  waww indah kan seperti dirimu
                </p>
              </motion.div>
            )}

            {stage === "bloomed" && (
              <motion.div
                key="bloomed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-3 w-full"
              >
                <p className="font-handwritten text-xl text-davel-pink-hot">
                  pilih lagunya buat nemenin kamu sampe selesai liat web ini
                </p>
                <ul className="flex flex-col gap-2 w-full">
                  {songs.map((song) => (
                    <motion.li key={song.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <button
                        type="button"
                        onClick={() => {
                          play(song.id);
                          setTimeout(() => onComplete(), 700);
                        }}
                        className="flex w-full items-center gap-3 rounded-2xl bg-white/85 backdrop-blur-sm p-3 text-left shadow-md hover:bg-pink-50 transition-colors"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-100 text-lg">
                          🎵
                        </span>
                        <span className="flex-1">
                          <span className="block font-semibold text-davel-ink text-sm">{song.title}</span>
                          <span className="block text-xs text-davel-ink-soft font-light">{song.artist}</span>
                        </span>
                        <HiPlay className="h-5 w-5 text-davel-rose" />
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
