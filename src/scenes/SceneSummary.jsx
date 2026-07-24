import { useState } from "react";
import { motion } from "framer-motion";
import { sliderQuestions } from "../content/questions";
import { generateWhatsappLink } from "../utils/generateWhatsappLink";
import { sceneTransition } from "../utils/animationVariants";
import { useApp } from "../context/AppContext";
import FloatingHearts from "../components/common/FloatingHearts";

// Scene 9: Ringkasan jawaban + tombol kirim ke WhatsApp (FR-33..FR-35).
export default function SceneSummary() {
  const { state } = useApp();
  const [sending, setSending] = useState(false);
  const { sliders, freeText } = state.answers;

  const handleSend = () => {
    setSending(true);
    const url = generateWhatsappLink({ sliders, freeText });
    window.open(url, "_blank");
    setSending(false);
  };

  return (
    <motion.div
      {...sceneTransition}
      className="relative flex h-full w-full items-center justify-center bg-transparent p-6 overflow-y-auto"
    >
      <FloatingHearts count={6} />

      <div className="w-full max-w-sm rounded-[2rem] border border-white/50 bg-white/40 p-6 md:p-8 backdrop-blur-xl shadow-xl flex flex-col gap-4 z-10 overflow-hidden">
        <h2 className="text-xl font-bold text-davel-rose text-center mb-1" style={{ fontFamily: "var(--font-serif)" }}>
          Ringkasan Jawaban 📜
        </h2>

        {/* Daftar Nilai Slider */}
        <div className="flex flex-col gap-2 rounded-2xl bg-white/80 p-4 border border-pink-50 shadow-sm">
          {sliderQuestions.map((q) => (
            <div key={q.id} className="flex justify-between text-xs md:text-sm text-davel-ink">
              <span className="font-medium opacity-85">{q.label}</span>
              <span className="font-bold text-davel-rose shrink-0 ml-2">
                {sliders[q.id] ?? 0}
                {q.unit}
              </span>
            </div>
          ))}
        </div>

        {/* Kotak Pesan dengan Scroll internal agar tidak meluap */}
        <div className="rounded-2xl bg-white/80 p-4 border border-pink-50 shadow-sm flex flex-col max-h-36 overflow-hidden">
          <p className="text-[10px] md:text-xs font-bold text-davel-ink-soft uppercase tracking-wider">
            Pesan kamu:
          </p>
          <div className="mt-1.5 overflow-y-auto pr-1 flex-1 scrollbar-thin scrollbar-thumb-pink-100">
            <p className="whitespace-pre-line text-xs md:text-sm text-davel-ink leading-relaxed">
              {freeText || "(kosong)"}
            </p>
          </div>
        </div>

        {/* Tombol Kirim */}
        <motion.button
          type="button"
          onClick={handleSend}
          disabled={sending}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-2 w-full rounded-xl bg-davel-rose py-3 font-display font-semibold text-white shadow-md hover:bg-opacity-95 active:scale-95 transition-all duration-200 cursor-pointer disabled:opacity-60 flex items-center justify-center gap-1.5"
        >
          {sending ? "Mengirim..." : "Kirim Jawaban 💌"}
        </motion.button>
      </div>
    </motion.div>
  );
}
