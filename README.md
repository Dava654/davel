# Davel — Interactive Love Story Experience

Scaffold awal berdasarkan PRD Davel v1.0. Berisi struktur folder, design system (Tailwind v4 + palet & font dari PRD), global state (Context API), dan komponen dasar untuk semua 9 scene di alur cerita.

## Menjalankan project

```bash
npm install
npm run dev       # dev server, biasanya di http://localhost:5173
npm run build      # production build ke /dist
npm run lint        # cek kode dengan oxlint
```

## Yang sudah jadi (scaffold)

- **Tailwind v4** sudah dikonfigurasi lewat `@tailwindcss/vite`, dengan token warna (`davel-pink`, `davel-peach`, `davel-cream`, `davel-lavender`, `davel-rose`, `davel-coral`) dan font (`Quicksand` untuk display, `Nunito` untuk body) sesuai PRD §10.
- **Global state** di `src/context/AppContext.jsx` — nyimpen scene aktif, state musik, dan jawaban slider/pesan bebas.
- **7 scene** di `src/scenes/` yang sudah kekoneksi jadi satu flow di `App.jsx`: Opening → Letter → Music → Chat → Timeline → Ending (question + slider + pesan) → Summary (kirim ke WhatsApp).
- Komponen dasar untuk tiap bagian (envelope, chat bubble, flee button "Engga", slider, dll) — fungsional tapi masih pakai styling minimal, belum di-polish visual.
- WhatsApp deep link generator (`src/utils/generateWhatsappLink.js`).

## Yang masih perlu kamu isi

Semua ada di `src/content/` — **ini folder utama yang perlu kamu edit**, gak perlu sentuh komponen:

| File | Isi |
|---|---|
| `letter.js` | Teks surat |
| `songs.js` | Daftar lagu + taruh file audio di `public/audio/` |
| `chatKenalan.js`, `chatTelegram.js`, `chatWhatsapp.js` | Isi chat tiap tahap |
| `timeline.js` | Momen-momen + foto (taruh di `public/images/timeline/`) |
| `questions.js` | Nomor WhatsApp tujuan, pertanyaan slider, teks ending question |

## Belum dikerjakan (belum masuk scope scaffold ini)

- Foto/audio asli — masih placeholder path.
- Polish visual & micro-interaction sesuai vision "premium, cute Gen-Z" (§10-11 PRD) — struktur & warna sudah sesuai brief, tapi detail micro-interaction/dekorasi sparkle masih basic.
- Deep-link testing per scene via React Router (opsional, sudah ke-install tapi belum dipakai).
- Autoplay-audio unlock UX yang lebih halus (sudah ada fallback catch, tapi belum ada UI khusus "tap untuk nyalain musik").
