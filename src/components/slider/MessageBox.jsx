import { freeTextPrompt, freeTextMaxLength } from "../../content/questions";

// Textbox pesan bebas (FR-32).
export default function MessageBox({ value, onChange }) {
  const emoji = value.length === 0 ? "📝" : "✍️💕";

  return (
    <div className="flex flex-col gap-4 bg-white/50 backdrop-blur-sm p-5 rounded-3xl border border-white/40 shadow-md items-center w-full">
      {/* Dynamic Avatar */}
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-sm border border-pink-100 animate-pulse">
        {emoji}
      </div>

      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="free-text" className="font-display text-sm md:text-base font-bold text-davel-rose text-center">
          {freeTextPrompt}
        </label>
        <textarea
          id="free-text"
          value={value}
          maxLength={freeTextMaxLength}
          onChange={(e) => onChange(e.target.value)}
          rows={5}
          className="w-full resize-none rounded-2xl border border-pink-100 bg-white p-3 text-xs md:text-sm text-davel-ink shadow-inner focus:border-davel-rose focus:outline-none transition-all"
          placeholder="Tulis pesan manismu di sini..."
        />
        <span className="self-end text-[10px] text-davel-ink-soft">
          {value.length}/{freeTextMaxLength}
        </span>
      </div>
    </div>
  );
}
