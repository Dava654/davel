import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import ChatBubble from "./ChatBubble";
import TypingIndicator from "./TypingIndicator";

// Menampilkan array pesan satu per satu, dengan typing indicator di antaranya (FR-14/FR-16).
// `messages` datang dari content/chatKenalan.js, chatTelegram.js, atau chatWhatsapp.js.
export default function ChatScreen({ messages, platform = "default", onDone }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showTyping, setShowTyping] = useState(true);
  const messagesEndRef = useRef(null);

  const isFinished = visibleCount >= messages.length;

  useEffect(() => {
    if (isFinished) {
      setShowTyping(false);
      return;
    }

    const delay = messages[visibleCount]?.delay ?? 1000;
    setShowTyping(true);
    const timer = setTimeout(() => {
      setShowTyping(false);
      setVisibleCount((c) => c + 1);
    }, delay);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleCount, messages]);

  // Scroll ke bawah saat ada pesan baru atau status typing berubah
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [visibleCount, showTyping, isFinished]);

  const buttonColorClass = {
    default: "bg-davel-rose hover:bg-opacity-90 text-white",
    telegram: "bg-[#3B82F6] hover:bg-opacity-90 text-white",
    whatsapp: "bg-[#25D366] hover:bg-opacity-90 text-davel-ink",
  }[platform] || "bg-davel-rose hover:bg-opacity-90 text-white";

  const buttonText = {
    default: "Lanjut ke Telegram ➔",
    telegram: "Lanjut ke WhatsApp ➔",
    whatsapp: "Lanjut ke Timeline ➔",
  }[platform] || "Lanjut ➔";

  return (
    <div className="mx-auto flex-1 w-full max-w-md overflow-y-auto px-4 pb-6">
      <div className="flex w-full min-h-full flex-col justify-end gap-2">
        {messages.slice(0, visibleCount).map((msg) => (
          <ChatBubble key={msg.id} sender={msg.sender} text={msg.text} platform={platform} />
        ))}
        {showTyping && visibleCount < messages.length && <TypingIndicator />}
        
        {isFinished && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            type="button"
            onClick={onDone}
            className={`mt-4 w-full rounded-xl py-3 font-display font-semibold shadow-md active:scale-98 transition-all duration-200 cursor-pointer ${buttonColorClass}`}
          >
            {buttonText}
          </motion.button>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
