import { useEffect } from "react";
import { useApp } from "../context/AppContext";
import { songs } from "../content/songs";

// Single global audio instance to prevent duplicate audio playback across mounts/unmounts
export let globalAudio = null;
if (typeof Audio !== "undefined") {
  globalAudio = new Audio();
}

// Mengontrol satu <audio> element global (persist lintas-scene, FR-12).
// Auto-lanjut ke lagu berikutnya saat lagu selesai (FR-11, looping playlist).
export function useAudioPlayer() {
  const { state, dispatch } = useApp();

  const { currentSongId, isPlaying, isMuted } = state.music;
  const currentSong = songs.find((s) => s.id === currentSongId);

  useEffect(() => {
    const audio = globalAudio;
    if (!audio || !currentSong) return;

    if (audio.src !== window.location.origin + currentSong.src) {
      audio.src = currentSong.src;
    }
    audio.muted = isMuted;

    if (isPlaying) {
      // Browser mungkin memblokir autoplay tanpa interaksi user (NFR Reliability).
      // Kalau gagal, isPlaying tetap true di state tapi audio nunggu tap berikutnya.
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [currentSong, isPlaying, isMuted]);

  useEffect(() => {
    const audio = globalAudio;
    if (!audio) return;

    const handleEnded = () => {
      const idx = songs.findIndex((s) => s.id === currentSongId);
      const nextSong = songs[(idx + 1) % songs.length]; // looping playlist
      dispatch({ type: "SET_SONG", songId: nextSong.id });
    };

    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, [currentSongId, dispatch]);

  return {
    currentSong,
    isPlaying,
    isMuted,
    play: (songId) => dispatch({ type: "SET_SONG", songId }),
    togglePlay: () => dispatch({ type: "TOGGLE_PLAY" }),
    toggleMute: () => dispatch({ type: "TOGGLE_MUTE" }),
  };
}
