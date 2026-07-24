import { useApp, SCENE_ORDER } from "../context/AppContext";

// Helper tipis di atas AppContext khusus buat perpindahan antar scene (S6 Sitemap).
export function useSceneNavigation() {
  const { state, dispatch } = useApp();

  const goToScene = (scene) => dispatch({ type: "GO_TO_SCENE", scene });
  const goToNextScene = () => dispatch({ type: "GO_TO_NEXT_SCENE" });

  const currentIndex = SCENE_ORDER.indexOf(state.currentScene);
  const isLastScene = currentIndex === SCENE_ORDER.length - 1;

  return {
    currentScene: state.currentScene,
    currentIndex,
    isLastScene,
    goToScene,
    goToNextScene,
  };
}
