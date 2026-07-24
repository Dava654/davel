import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ChatScreen from "../components/chat/ChatScreen";
import { chatKenalan } from "../content/chatKenalan";
import { chatTelegram } from "../content/chatTelegram";
import { chatWhatsapp } from "../content/chatWhatsapp";
import { sceneTransition } from "../utils/animationVariants";
import { useSceneNavigation } from "../hooks/useSceneNavigation";

// Scene 4: Awal Kenalan -> transisi "Xixix Lucuuuu" -> Telegram -> WhatsApp (FR-17/FR-18).
const STAGES = ["kenalan", "transition", "telegram", "whatsapp"];

function ChatHeader({ platform }) {
  const headerStyle =
    {
      default: "bg-davel-pink text-davel-ink border-b border-davel-rose/20",
      telegram: "bg-[#24A1DE] text-white",
      whatsapp: "bg-[#075E54] text-white",
    }[platform] || "bg-davel-pink text-davel-ink";

  const contactName =
    {
      default: "Awal Kenal",
      telegram: "ell",
      whatsapp: "Sayangku",
    }[platform] || "Chat";

  const avatarEmoji =
    {
      default: "🐰",
      telegram: "🧸",
      whatsapp: "🐱",
    }[platform] || "🐰";

  const avatarBg =
    {
      default: "bg-white",
      telegram: "bg-white/20",
      whatsapp: "bg-white/20",
    }[platform] || "bg-white";

  return (
    <div
      className={`flex items-center justify-between px-4 pt-8 pb-3 shadow-sm transition-colors duration-300 ${headerStyle}`}
    >
      <div className="flex items-center gap-3">
        {/* Back icon */}
        <span className="text-lg opacity-85 select-none font-bold">←</span>
        {/* Profile Avatar */}
        <div
          className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl shadow-sm ${avatarBg} overflow-hidden`}
        >
          {platform === "whatsapp" ? (
            <img
              src="/images/avatar-wa.jpg"
              alt="avatar"
              className="h-full w-full object-cover"
            />
          ) : (
            avatarEmoji
          )}
          {/* Online green indicator */}
          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-white bg-green-500 animate-pulse z-10"></span>
        </div>
        {/* Name and Status */}
        <div className="flex flex-col">
          <span className="font-display font-bold text-sm leading-tight">
            {contactName}
          </span>
          <span className="text-[10px] opacity-80 leading-none">Online</span>
        </div>
      </div>
      {/* Call / Video Icons */}
      <div className="flex items-center gap-4 text-sm opacity-85">
        <span className="cursor-pointer hover:opacity-100">📞</span>
        <span className="cursor-pointer hover:opacity-100">📹</span>
      </div>
    </div>
  );
}

export default function SceneChat() {
  const [stageIndex, setStageIndex] = useState(0);
  const { goToNextScene } = useSceneNavigation();
  const stage = STAGES[stageIndex];

  const advanceStage = () => {
    if (stageIndex < STAGES.length - 1) {
      setStageIndex((i) => i + 1);
    } else {
      goToNextScene();
    }
  };

  useEffect(() => {
    if (stage === "transition") {
      const timer = setTimeout(() => {
        advanceStage();
      }, 1800);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageIndex]);

  return (
    <motion.div
      {...sceneTransition}
      className="relative flex h-full w-full flex-col bg-white overflow-hidden"
    >
      {/* Active Stage */}
      <AnimatePresence mode="wait">
        {stage === "kenalan" && (
          <motion.div
            key="kenalan"
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col overflow-hidden bg-davel-cream"
          >
            <ChatHeader platform="default" />
            <ChatScreen
              messages={chatKenalan}
              platform="default"
              onDone={advanceStage}
            />
          </motion.div>
        )}

        {stage === "transition" && (
          <motion.div
            key="transition"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex flex-1 w-full flex-col items-center justify-center bg-davel-cream p-6 text-center"
          >
            <p
              className="text-3xl font-semibold text-davel-rose drop-shadow-sm animate-pulse italic"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              xixix lucuuukannn
            </p>
          </motion.div>
        )}

        {stage === "telegram" && (
          <motion.div
            key="telegram"
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col overflow-hidden bg-[#eef2f5]"
          >
            <ChatHeader platform="telegram" />
            <ChatScreen
              messages={chatTelegram}
              platform="telegram"
              onDone={advanceStage}
            />
          </motion.div>
        )}

        {stage === "whatsapp" && (
          <motion.div
            key="whatsapp"
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col overflow-hidden bg-[#efeae2]"
          >
            <ChatHeader platform="whatsapp" />
            <ChatScreen
              messages={chatWhatsapp}
              platform="whatsapp"
              onDone={advanceStage}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
