import { motion } from "framer-motion";
import { HiPlay } from "react-icons/hi2";
import { songs } from "../../content/songs";
import { useAudioPlayer } from "../../hooks/useAudioPlayer";

// Daftar lagu bergaya Spotify (FR-8/FR-9). Memilih lagu memutar musik & lanjut scene (FR-10).
export default function MusicPicker({ onPick }) {
  const { play } = useAudioPlayer();

  const handlePick = (songId) => {
    play(songId);
    onPick?.();
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-md flex-col justify-center gap-4 px-6">
      <h2 className="text-xl font-semibold text-davel-rose italic" style={{ fontFamily: "var(--font-serif)" }}>
        Pilih lagu buat nemenin cerita kita ♪
      </h2>
      <ul className="flex flex-col gap-3">
        {songs.map((song) => (
          <motion.li key={song.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <button
              type="button"
              onClick={() => handlePick(song.id)}
              className="flex w-full items-center gap-3 rounded-xl bg-davel-white p-3 text-left shadow-sm"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-davel-lavender text-lg">
                🎵
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-davel-ink" style={{ fontFamily: "var(--font-body)" }}>{song.title}</span>
                <span className="block text-sm text-davel-ink-soft font-light" style={{ fontFamily: "var(--font-body)" }}>{song.artist}</span>
              </span>
              <HiPlay className="h-5 w-5 text-davel-rose" />
            </button>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
