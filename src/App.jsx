import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AppProvider } from "./context/AppContext";
import { useSceneNavigation } from "./hooks/useSceneNavigation";
import MusicControl from "./components/common/MusicControl";
import PinLockScreen from "./components/PinLockScreen";
import FlowerBloom from "./components/FlowerBloom";
import BookOpenTransition from "./components/BookOpenTransition";

import SceneOpening from "./scenes/SceneOpening";
import SceneLetter from "./scenes/SceneLetter";
import SceneChat from "./scenes/SceneChat";
import SceneTimeline from "./scenes/SceneTimeline";
import SceneEnding from "./scenes/SceneEnding";
import SceneSummary from "./scenes/SceneSummary";

// Peta scene -> komponen, urutannya mengikuti AppContext.SCENE_ORDER (PRD S6 Sitemap).
const SCENE_COMPONENTS = {
  opening: SceneOpening,
  letter: SceneLetter,
  chat: SceneChat,
  timeline: SceneTimeline,
  ending: SceneEnding,
  summary: SceneSummary,
};

function SceneRouter() {
  const { currentScene } = useSceneNavigation();
  const CurrentSceneComponent = SCENE_COMPONENTS[currentScene];

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-transparent">
      <AnimatePresence mode="wait">
        <CurrentSceneComponent key={currentScene} />
      </AnimatePresence>
      <MusicControl />
    </div>
  );
}

function AppLayout() {
  const { currentScene } = useSceneNavigation();
  const isPhoneMode = currentScene === "chat";
  const [photoError, setPhotoError] = useState(false);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#253043] overflow-hidden select-none font-body p-4 md:p-8">
      {/* Main Notebook Container */}
      <div className="relative flex w-full max-w-5xl h-full md:h-[600px] bg-transparent z-20 overflow-visible">
        
        {/* LEFT PAGE (Viewport for scenes) */}
        <div className="relative w-full md:w-1/2 h-full bg-[#181a1e] bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:18px_18px] rounded-2xl md:rounded-r-none md:rounded-l-3xl border-l-[14px] border-[#e29339] shadow-2xl flex flex-col overflow-hidden">
          {/* Page shadow crease (inner shadow on the right on desktop) */}
          <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-black/55 to-transparent pointer-events-none z-30 hidden md:block" />
          
          {/* Active scene router */}
          <div className="flex-1 w-full h-full relative z-10 overflow-hidden">
            {/* If in phone mode (chat), we wrap it in a clean phone canvas inside the page, or render it directly */}
            {isPhoneMode ? (
              <div className="w-full h-full flex items-center justify-center p-3 md:p-6">
                <div className="relative flex h-full max-h-[520px] w-full max-w-[320px] flex-col bg-white overflow-hidden rounded-[2.5rem] border-8 border-zinc-700 shadow-xl">
                  <SceneRouter />
                </div>
              </div>
            ) : (
              <SceneRouter />
            )}
          </div>

          {/* Mobile Binder Rings (visible on left edge on mobile only) */}
          <div className="md:hidden absolute left-0 top-0 bottom-0 w-4 flex flex-col justify-around py-6 z-30 pointer-events-none">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="w-6 h-2 rounded-full bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-400 border border-zinc-500/60 shadow-sm" style={{ marginLeft: "-8px" }} />
            ))}
          </div>
        </div>

        {/* MIDDLE SPIRAL BINDER RINGS (Only on desktop) */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-6 flex-col justify-around py-4 z-40 pointer-events-none">
          {/* Middle Crease shadow */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-8 bg-gradient-to-r from-black/40 via-black/70 to-black/40 z-10" />
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="w-8 h-3 rounded-full bg-gradient-to-r from-zinc-400 via-zinc-200 to-zinc-500 border border-zinc-600 shadow-md z-20" />
          ))}
        </div>

        {/* RIGHT PAGE (Scrapbook decorations - Desktop only) */}
        <div className="hidden md:flex w-1/2 h-full bg-[#181a1e] bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:18px_18px] rounded-r-3xl shadow-2xl relative flex-col items-center justify-center p-8 overflow-hidden">
          {/* Page shadow crease on the left */}
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-black/55 to-transparent pointer-events-none z-30" />
          
          {/* Right Page Content (Matches the screenshot layout) */}
          <div className="w-full flex flex-col items-center gap-8 z-10 relative text-white">
            
            {/* Top Stickers Group */}
            <div className="relative flex justify-center items-center w-full min-h-[140px]">
              {/* Polaroid Photo Sticker */}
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

              {/* Cake Sticker */}
              <div className="absolute top-0 right-16 rotate-[8deg] bg-amber-900/10 p-1 rounded-2xl animate-float">
                <span className="text-6xl filter drop-shadow-md">🎂</span>
              </div>

              {/* Silver Balloons */}
              <div className="absolute right-4 top-2 rotate-[-5deg] animate-pulse">
                <span className="text-5xl filter drop-shadow-md">🎈</span>
              </div>
            </div>

            {/* Glowing neon HAPPY BIRTHDAY & ANNIVERSARY */}
            <div className="text-center flex flex-col items-center gap-1">
              <h1 className="text-3xl font-extrabold tracking-wider font-display text-white select-none drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] uppercase">
                Happy Birthday
              </h1>
              <span className="text-2xl font-bold text-davel-pink-hot select-none drop-shadow-[0_0_8px_rgba(255,105,180,0.6)] font-display uppercase tracking-widest -mt-1">
                & Anniversary
              </span>
              {/* Cute heart outline line */}
              <div className="w-48 h-6 flex items-center justify-center mt-1">
                <svg width="150" height="20" viewBox="0 0 150 20" fill="none" className="stroke-white stroke-2 opacity-80">
                  <path d="M10 10C30 10 40 10 60 10C65 10 70 5 75 10C80 15 85 10 90 10C110 10 120 10 140 10" />
                </svg>
              </div>
              <p className="font-handwritten text-xl text-davel-pink-hot mt-1">
                By : Davaaaa
              </p>
            </div>

            {/* CREATED BY: DAVAAAA typewriter look */}
            <div className="flex flex-col items-center mt-6">
              <p className="font-mono text-[11px] tracking-[0.25em] text-zinc-400 uppercase">
                Created By:
              </p>
              <p className="font-mono text-sm font-semibold tracking-widest text-white mt-1 uppercase">
                Davaaaa
              </p>
            </div>
            
            {/* White Star Sticker */}
            <span className="absolute bottom-6 left-6 text-3xl opacity-50 animate-sparkle select-none">✦</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function App() {
  const [lockState, setLockState] = useState("locked"); // 'locked' | 'blooming' | 'book-opening' | 'unlocked'

  return (
    <AppProvider>
      <AnimatePresence mode="sync">
        {lockState === "locked" && (
          <PinLockScreen key="pin-lock" onUnlock={() => setLockState("blooming")} />
        )}
        {lockState === "blooming" && (
          <FlowerBloom key="flower-bloom" onComplete={() => setLockState("book-opening")} />
        )}
        {lockState === "book-opening" && (
          <BookOpenTransition key="book-open" onComplete={() => setLockState("unlocked")} />
        )}
        {lockState === "unlocked" && (
          <AppLayout key="main-app" />
        )}
      </AnimatePresence>
    </AppProvider>
  );
}

