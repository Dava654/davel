import { useState } from "react";
import { motion } from "framer-motion";

// Satu bubble chat (FR-14). `platform` mengubah gaya biar mirip Telegram/WhatsApp asli (FR-17).
export default function ChatBubble({ sender, text, platform = "default" }) {
  const isMe = sender === "me";
  const [imgError, setImgError] = useState(false);

  const platformBubbleColor = {
    default: isMe ? "bg-davel-rose text-white" : "bg-white text-davel-ink",
    telegram: isMe ? "bg-[#4f9efc] text-white" : "bg-white text-davel-ink",
    whatsapp: isMe ? "bg-[#d9fdd3] text-davel-ink" : "bg-white text-davel-ink",
  }[platform] || "bg-davel-rose text-white";

  const avatarBg = isMe
    ? "bg-gradient-to-br from-blue-100 to-davel-sky border-2 border-blue-200/50"
    : "bg-gradient-to-br from-pink-100 to-davel-pink border-2 border-pink-200/50";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`flex items-end gap-2 ${isMe ? "justify-end" : "justify-start"}`}
    >
      {!isMe && (
        <div
          className={`flex h-9 w-9 shrink-0 overflow-hidden select-none items-center justify-center rounded-full text-base shadow-md ${avatarBg}`}
          style={{ filter: "drop-shadow(0 0 3px rgba(255,105,180,0.25))" }}
        >
          {!imgError ? (
            <img 
              src="/images/avatar-wa.jpg" 
              alt="avatar" 
              className="h-full w-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            "🐰"
          )}
        </div>
      )}
      <div
        className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm shadow-sm sm:text-base ${platformBubbleColor}`}
      >
        {text}
      </div>
      {isMe && (
        <div
          className={`flex h-9 w-9 shrink-0 overflow-hidden select-none items-center justify-center rounded-full text-base shadow-md ${avatarBg}`}
          style={{ filter: "drop-shadow(0 0 3px rgba(100,149,237,0.25))" }}
        >
          {!imgError ? (
            <img 
              src="/images/avatar-dava.jpg" 
              alt="avatar" 
              className="h-full w-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            "🧸"
          )}
        </div>
      )}
    </motion.div>
  );
}
