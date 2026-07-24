import { createContext, useContext, useReducer } from "react";

// Urutan scene mengikuti Sitemap PRD S6. Dipakai oleh useSceneNavigation.
// Mengikuti 7 file scene di src/scenes/ (SceneEnding membungkus ending question,
// slider questions, dan free text sebagai sub-step internal — lihat SceneEnding.jsx).
export const SCENE_ORDER = [
  "opening",
  "letter",
  "chat",
  "timeline",
  "ending",
  "summary",
];

const initialState = {
  currentScene: SCENE_ORDER[0],
  music: {
    currentSongId: null,
    isPlaying: false,
    isMuted: false,
  },
  answers: {
    sliders: {}, // { [questionId]: value }
    freeText: "",
  },
};

function appReducer(state, action) {
  switch (action.type) {
    case "GO_TO_SCENE":
      return { ...state, currentScene: action.scene };

    case "GO_TO_NEXT_SCENE": {
      const idx = SCENE_ORDER.indexOf(state.currentScene);
      const next = SCENE_ORDER[Math.min(idx + 1, SCENE_ORDER.length - 1)];
      return { ...state, currentScene: next };
    }

    case "SET_SONG":
      return {
        ...state,
        music: { ...state.music, currentSongId: action.songId, isPlaying: true },
      };

    case "TOGGLE_PLAY":
      return { ...state, music: { ...state.music, isPlaying: !state.music.isPlaying } };

    case "TOGGLE_MUTE":
      return { ...state, music: { ...state.music, isMuted: !state.music.isMuted } };

    case "SET_SLIDER_ANSWER":
      return {
        ...state,
        answers: {
          ...state.answers,
          sliders: { ...state.answers.sliders, [action.questionId]: action.value },
        },
      };

    case "SET_FREE_TEXT":
      return { ...state, answers: { ...state.answers, freeText: action.text } };

    default:
      return state;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
