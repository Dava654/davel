import { HiSpeakerWave, HiSpeakerXMark } from "react-icons/hi2";
import { useAudioPlayer } from "../../hooks/useAudioPlayer";

// Kontrol mute persist di seluruh scene (FR-13, Interaction Design S12).
export default function MusicControl() {
  const { currentSong, isMuted, toggleMute } = useAudioPlayer();

  if (!currentSong) return null;

  return (
    <button
      type="button"
      onClick={toggleMute}
      aria-label={isMuted ? "Nyalakan musik" : "Matikan musik"}
      className="absolute bottom-4 right-4 z-50 flex items-center justify-center rounded-full bg-davel-white/80 p-3 shadow-md backdrop-blur transition hover:bg-davel-white"
    >
      {isMuted ? (
        <HiSpeakerXMark className="h-5 w-5 text-davel-rose" />
      ) : (
        <HiSpeakerWave className="h-5 w-5 text-davel-rose" />
      )}
    </button>
  );
}
