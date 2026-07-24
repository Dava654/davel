import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { timelineData } from "../content/timeline";
import { sceneTransition } from "../utils/animationVariants";
import { useSceneNavigation } from "../hooks/useSceneNavigation";
import { globalAudio } from "../hooks/useAudioPlayer";

export default function SceneTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { goToNextScene } = useSceneNavigation();
  
  const [displayedTitle, setDisplayedTitle] = useState("");
  const [displayedDesc, setDisplayedDesc] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const currentMoment = timelineData[activeIndex];
  const timersRef = useRef({ start: null, title: null, desc: null });
  const videoRef = useRef(null);
  const isVideo = currentMoment.banner?.endsWith(".mp4");

  // Typewriter effect
  useEffect(() => {
    setIsTypingComplete(false);
    setDisplayedTitle("");
    setDisplayedDesc("");

    let titleIndex = 0;
    let descIndex = 0;

    const typeTitle = () => {
      if (titleIndex < currentMoment.title.length) {
        setDisplayedTitle(currentMoment.title.slice(0, titleIndex + 1));
        titleIndex++;
        timersRef.current.title = setTimeout(typeTitle, 60); // Kecepatan ketik judul
      } else {
        timersRef.current.desc = setTimeout(typeDesc, 400); // Jeda sebelum ketik deskripsi
      }
    };

    const typeDesc = () => {
      if (descIndex < currentMoment.description.length) {
        setDisplayedDesc(currentMoment.description.slice(0, descIndex + 1));
        descIndex++;
        timersRef.current.desc = setTimeout(typeDesc, 35); // Kecepatan ketik deskripsi
      } else {
        setIsTypingComplete(true);
      }
    };

    // Mulai ngetik setelah delay dikit saat foto muncul
    timersRef.current.start = setTimeout(typeTitle, 600);

    return () => {
      clearTimeout(timersRef.current.start);
      clearTimeout(timersRef.current.title);
      clearTimeout(timersRef.current.desc);
    };
  }, [activeIndex, currentMoment]);

  // Audio ducking: kecilkan bg music saat slide video aktif, pulihkan saat bukan video
  useEffect(() => {
    const bgAudio = globalAudio;
    if (!bgAudio) return;
    if (isVideo) {
      // Kecilkan bg music jadi 70% volume normal
      bgAudio.volume = 0.7;
      // Setel video volume ke 100%
      if (videoRef.current) videoRef.current.volume = 1.0;
    } else {
      // Pulihkan bg music ke volume normal
      bgAudio.volume = 1.0;
    }
    return () => {
      // Pastikan volume bg music pulih saat unmount/ganti slide
      if (bgAudio) bgAudio.volume = 1.0;
    };
  }, [isVideo]);

  const handleNext = () => {
    if (activeIndex < timelineData.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else {
      goToNextScene();
    }
  };

  const handleScreenClick = () => {
    if (!isTypingComplete) {
      // Fast forward text
      clearTimeout(timersRef.current.start);
      clearTimeout(timersRef.current.title);
      clearTimeout(timersRef.current.desc);
      
      setDisplayedTitle(currentMoment.title);
      setDisplayedDesc(currentMoment.description);
      setIsTypingComplete(true);
    } else {
      // Pindah ke momen selanjutnya
      handleNext();
    }
  };

  const slideVariants = {
    enter: { opacity: 0, scale: 1.05, filter: "blur(8px)" },
    center: { opacity: 1, scale: 1, filter: "blur(0px)" },
    exit: { opacity: 0, scale: 0.95, filter: "blur(8px)" },
  };

  return (
    <motion.div
      {...sceneTransition}
      className="relative flex h-full w-full flex-col bg-zinc-950 overflow-hidden text-white select-none cursor-pointer" style={{ fontFamily: "var(--font-body)" }}
      onClick={handleScreenClick}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full flex flex-col items-center justify-between px-5 py-6"
        >
          {/* Header Title: Always stays at the top */}
          <div className="w-full text-center mt-2 z-10">
            <h3 className="text-xl md:text-2xl font-serif italic text-white/95 drop-shadow-md min-h-[32px] flex items-center justify-center font-medium">
              {displayedTitle}
              {displayedTitle.length < currentMoment.title.length && <span className="animate-pulse ml-0.5">|</span>}
            </h3>
          </div>

          {/* Content Area (Media + Description) */}
          <div className={`flex-1 w-full flex flex-col items-center ${currentMoment.banner ? "justify-center gap-4" : "justify-start gap-2 mt-4 md:mt-6"} my-2 overflow-hidden z-10`}>
            {currentMoment.banner ? (
              <div className="relative w-full max-h-[50%] flex items-center justify-center pointer-events-none mt-1">
                {currentMoment.banner.endsWith(".mp4") ? (
                  <video
                    ref={videoRef}
                    src={currentMoment.banner}
                    autoPlay
                    loop
                    playsInline
                    className="max-w-full max-h-full object-contain rounded-xl shadow-2xl border border-white/10"
                  />
                ) : (
                  <img
                    src={currentMoment.banner}
                    alt={currentMoment.title}
                    className="max-w-full max-h-full object-contain rounded-xl shadow-2xl border border-white/10"
                  />
                )}
              </div>
            ) : null}

            {/* Description Box: dynamically fills remaining flex space without overflowing */}
            <div className="w-full flex-1 min-h-0 overflow-y-auto px-4 py-1 scrollbar-thin scrollbar-thumb-zinc-800 text-center">
              <p className="text-[13px] md:text-[14px] text-zinc-300 font-light tracking-wide leading-relaxed max-w-sm mx-auto whitespace-pre-line pb-8">
                {displayedDesc}
                {displayedTitle.length === currentMoment.title.length && displayedDesc.length < currentMoment.description.length && <span className="animate-pulse ml-0.5">|</span>}
              </p>
            </div>
          </div>

          {/* Footer: Tap indicator */}
          <div 
            className={`h-6 mb-2 transition-opacity duration-500 z-10 ${isTypingComplete ? "opacity-100" : "opacity-0"}`}
          >
            <span className="text-[10px] font-semibold text-white/30 tracking-[0.25em] animate-pulse uppercase" style={{ fontFamily: "var(--font-body)" }}>
              Tap untuk selanjutnya
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
