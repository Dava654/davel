import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * BookOpenTransition
 * Buku yang IDENTIK 100% dengan AppLayout (same classes, same sizes, same content).
 * Cover overlay di atas left page flip terbuka → seamless masuk ke AppLayout.
 */
export default function BookOpenTransition({ onComplete }) {
  const [stage, setStage] = useState("closed"); // 'closed' | 'opening' | 'turning' | 'done'
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setStage("opening"), 1200);   // cover mulai flip
    const t2 = setTimeout(() => setStage("turning"), 4500);  // halaman 2 mulai flip
    const t3 = setTimeout(() => setStage("done"), 6200);
    const t4 = setTimeout(() => onComplete(), 6500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onComplete]);

  return (
    <motion.div
      key="book-open"
      className="fixed inset-0 flex items-center justify-center bg-[#253043] overflow-hidden select-none font-body p-4 md:p-8 z-[9997]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      {/* ── IDENTIK DENGAN AppLayout BOOK WRAPPER ── */}
      <div className="relative flex w-full max-w-5xl h-full md:h-[600px] bg-transparent z-20 overflow-visible">

        {/* ── LEFT PAGE — sama persis ── */}
        <div className="relative w-full md:w-1/2 h-full bg-[#181a1e] bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:18px_18px] rounded-2xl md:rounded-r-none md:rounded-l-3xl border-l-[14px] border-[#e29339] shadow-2xl flex flex-col overflow-hidden">
          {/* Crease shadow */}
          <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-black/55 to-transparent pointer-events-none z-30 hidden md:block" />

          {/* Left page inside content — revealed when cover flips */}
          <motion.div
            className="flex-1 w-full h-full flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: stage !== "closed" ? 1 : 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="flex flex-col items-center gap-3 text-center px-8">
              <span className="text-5xl select-none">📖</span>
              <p className="font-display font-black text-2xl text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]">
                Selamat Datang
              </p>
              <p className="font-handwritten text-xl text-davel-pink-hot">
                Di buku kenangan kita~ 💖
              </p>
            </div>
          </motion.div>

          {/* Mobile rings */}
          <div className="md:hidden absolute left-0 top-0 bottom-0 w-4 flex flex-col justify-around py-6 z-30 pointer-events-none">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="w-6 h-2 rounded-full bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-400 border border-zinc-500/60 shadow-sm" style={{ marginLeft: "-8px" }} />
            ))}
          </div>
        </div>

        {/* ── MIDDLE SPIRAL BINDER RINGS — muncul saat cover flip ── */}
        <motion.div
          className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-6 flex-col justify-around py-4 z-40 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === "closed" ? 0 : 1 }}
          transition={{ duration: 0.4, delay: 1.8 }}
        >
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-8 bg-gradient-to-r from-black/40 via-black/70 to-black/40 z-10" />
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="w-8 h-3 rounded-full bg-gradient-to-r from-zinc-400 via-zinc-200 to-zinc-500 border border-zinc-600 shadow-md z-20" />
          ))}
        </motion.div>

        {/* ── RIGHT PAGE — muncul saat cover flip ── */}
        <motion.div
          className="hidden md:flex w-1/2 h-full bg-[#181a1e] bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:18px_18px] rounded-r-3xl shadow-2xl relative flex-col items-center justify-center p-8 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === "closed" ? 0 : 1 }}
          transition={{ duration: 0.5, delay: 1.8 }}
        >
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-black/55 to-transparent pointer-events-none z-30" />

          <div className="w-full flex flex-col items-center gap-8 z-10 relative text-white">

            {/* Top Stickers Group */}
            <div className="relative flex justify-center items-center w-full min-h-[140px]">
              <div className="absolute left-4 rotate-[-12deg] p-2 bg-white border border-zinc-300 shadow-lg rounded-sm w-36">
                <div className="w-full aspect-[4/3] bg-zinc-800 rounded-sm overflow-hidden flex items-center justify-center text-3xl">
                  {!photoError ? (
                    <img 
                      src="/images/us.jpg" 
                      alt="Us" 
                      className="w-full h-full object-cover"
                      onError={() => setPhotoError(true)}
                    />
                  ) : (
                    "👩‍❤️‍👨"
                  )}
                </div>
                <p className="font-handwritten text-xs font-bold text-davel-ink text-center mt-1.5 leading-none">
                  Us 💖
                </p>
              </div>
              <div className="absolute top-0 right-16 rotate-[8deg] bg-amber-900/10 p-1 rounded-2xl animate-float">
                <span className="text-6xl filter drop-shadow-md">🎂</span>
              </div>
              <div className="absolute right-4 top-2 rotate-[-5deg] animate-pulse">
                <span className="text-5xl filter drop-shadow-md">🎈</span>
              </div>
            </div>

            {/* Neon title */}
            <div className="text-center flex flex-col items-center gap-1">
              <h1 className="text-3xl font-extrabold tracking-wider font-display text-white select-none drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] uppercase">
                Happy Birthday
              </h1>
              <span className="text-2xl font-bold text-davel-pink-hot select-none drop-shadow-[0_0_8px_rgba(255,105,180,0.6)] font-display uppercase tracking-widest -mt-1">
                &amp; Anniversary
              </span>
              <div className="w-48 h-6 flex items-center justify-center mt-1">
                <svg width="150" height="20" viewBox="0 0 150 20" fill="none" className="stroke-white stroke-2 opacity-80">
                  <path d="M10 10C30 10 40 10 60 10C65 10 70 5 75 10C80 15 85 10 90 10C110 10 120 10 140 10" />
                </svg>
              </div>
              <p className="font-handwritten text-xl text-davel-pink-hot mt-1">By : Davaaaa</p>
            </div>

            {/* Created by */}
            <div className="flex flex-col items-center mt-6">
              <p className="font-mono text-[11px] tracking-[0.25em] text-zinc-400 uppercase">Created By:</p>
              <p className="font-mono text-sm font-semibold tracking-widest text-white mt-1 uppercase">Davaaaa</p>
            </div>

            <span className="absolute bottom-6 left-6 text-3xl opacity-50 animate-sparkle select-none">✦</span>
          </div>
        </motion.div>

        {/* ── COVER OVERLAY (flip ke-1) ── */}
        <div
          className="absolute left-0 top-0 h-full md:w-1/2 w-full z-50"
          style={{ perspective: "1400px" }}
        >
          <motion.div
            className="absolute inset-0 origin-right"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateY: stage === "closed" ? 0 : -178 }}
            transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* FRONT of cover */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl md:rounded-r-none md:rounded-l-3xl"
              style={{
                backfaceVisibility: "hidden",
                background: "linear-gradient(135deg, #1a1824 0%, #231f32 60%, #16121e 100%)",
                borderLeft: "14px solid #e29339",
                boxShadow: "inset -10px 0 25px rgba(0,0,0,0.7)",
              }}
            >
              <div className="flex flex-col items-center gap-3 text-center px-10">
                <div className="flex items-center gap-2 w-full justify-center">
                  <div className="h-px flex-1 bg-amber-400/40" />
                  <span className="text-amber-400/60 text-xs">✦</span>
                  <div className="h-px flex-1 bg-amber-400/40" />
                </div>
                <img src="/images/logo.png" className="w-16 h-16 object-contain select-none" alt="Logo" />
                <h1 className="font-display font-black text-white uppercase tracking-[0.12em] drop-shadow-[0_0_14px_rgba(255,255,255,0.5)] text-center"
                  style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)" }}>
                  MARSELLA AGUSTIANI
                </h1>
                <p className="font-handwritten text-base text-davel-pink-hot">
                  Happy Birthday &amp; Anniversary
                </p>
                <p className="font-mono text-[10px] tracking-[0.3em] text-zinc-400 uppercase">
                  by Davaaaa
                </p>
                <div className="flex items-center gap-2 w-full justify-center mt-1">
                  <div className="h-px flex-1 bg-amber-400/40" />
                  <span className="text-amber-400/60 text-xs">✦</span>
                  <div className="h-px flex-1 bg-amber-400/40" />
                </div>
              </div>
            </div>
            {/* BACK of cover */}
            <div
              className="absolute inset-0 rounded-2xl md:rounded-r-none md:rounded-l-3xl bg-[#181a1e] bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:18px_18px]"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            />
          </motion.div>
        </div>

        {/* ── INNER PAGE FLIP (ke-2) — setelah Selamat Datang ── */}
        <div
          className="absolute left-0 top-0 h-full md:w-1/2 w-full z-[45]"
          style={{ perspective: "1400px" }}
        >
          <motion.div
            className="absolute inset-0 origin-right"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateY: stage === "turning" || stage === "done" ? -178 : 0 }}
            transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Front — same dark grid as left page */}
            <div
              className="absolute inset-0 overflow-hidden rounded-2xl md:rounded-r-none md:rounded-l-3xl bg-[#181a1e] bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:18px_18px]"
              style={{
                backfaceVisibility: "hidden",
                borderLeft: "14px solid #e29339",
                boxShadow: "inset -10px 0 25px rgba(0,0,0,0.5)",
              }}
            />
            {/* Back — dark grid (seamless ke AppLayout) */}
            <div
              className="absolute inset-0 rounded-2xl md:rounded-r-none md:rounded-l-3xl bg-[#181a1e] bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:18px_18px]"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            />
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
