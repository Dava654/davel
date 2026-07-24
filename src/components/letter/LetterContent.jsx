import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { letterContent } from "../../content/letter";

// Isi surat dengan efek typing per karakter (FR-6). Konten dari content/letter.js (FR-7).
export default function LetterContent({ onDone }) {
  const [paragraphIndex, setParagraphIndex] = useState(0);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (paragraphIndex >= letterContent.paragraphs.length) {
      onDone?.();
      return;
    }

    const fullText = letterContent.paragraphs[paragraphIndex];
    let charIndex = 0;
    setTypedText("");

    const interval = setInterval(() => {
      charIndex += 1;
      setTypedText(fullText.slice(0, charIndex));
      if (charIndex >= fullText.length) {
        clearInterval(interval);
        setTimeout(() => setParagraphIndex((i) => i + 1), 900);
      }
    }, 28);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paragraphIndex]);

  return (
    <div className="mx-auto flex h-full w-full max-w-md flex-col justify-center gap-4 px-6">
      <p className="font-display text-lg font-semibold text-davel-rose">
        {letterContent.greeting}
      </p>
      <motion.p
        key={paragraphIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-24 whitespace-pre-line text-base leading-relaxed text-davel-ink"
      >
        {typedText}
        <span className="animate-pulse">|</span>
      </motion.p>
    </div>
  );
}
