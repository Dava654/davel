import { sliderQuestions, whatsappNumber } from "../content/questions";

// Menyusun ringkasan jawaban (FR-33) lalu men-generate WhatsApp deep link (FR-34).
export function generateWhatsappLink({ sliders, freeText }) {
  const lines = [
    "Halooo Sayang! Ini jawaban dari akuuuu",
    "",
    "Hasil Penilaian Aku:",
    ...sliderQuestions.map((q) => {
      const value = sliders[q.id] ?? 0;
      return `- ${q.label}: *${value}${q.unit}*`;
    }),
    "",
    "Pesan Buat Kamu:",
    `"${freeText?.trim() || "(kosong)"}"`,
    "",
    "I love you cayang",
  ];

  const message = lines.join("\n");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${whatsappNumber}?text=${encoded}`;
}
