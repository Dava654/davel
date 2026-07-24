// Konfigurasi Scene 6-8: Ending Question, Slider Questions, Free Text

export const endingQuestion = {
  text: "Kamu sayang aku ga?",
  yesLabel: "❤️ Iya",
  noLabel: "💔 Engga", // tombol ini akan "kabur" (lihat components/ending/FleeButton.jsx)
};

// Slider: 0-10000% biar lucu-lucuan, sisanya 0-100%
export const sliderQuestions = [
  {
    id: "sayang",
    label: "Seberapa sayang kamu ke aku?",
    min: 0,
    max: 10000,
    unit: "%",
  },
  { id: "asik", label: "Seberapa asik aku?", min: 0, max: 100, unit: "%" },
  {
    id: "ngeselin",
    label: "Seberapa ngeselin aku?",
    min: 0,
    max: 100,
    unit: "%",
  },
  {
    id: "suka",
    label: "Seberapa suka hubungan kita??",
    min: 0,
    max: 100,
    unit: "%",
  },
];

export const freeTextPrompt = "kirim pesan buat cowomu";
export const freeTextMaxLength = 1000;

// Nomor WhatsApp tujuan pengiriman jawaban (FR-34)
export const whatsappNumber = "6281389943338";
