import { motion } from "framer-motion";
import MusicPicker from "../components/music/MusicPicker";
import { sceneTransition } from "../utils/animationVariants";
import { useSceneNavigation } from "../hooks/useSceneNavigation";

export default function SceneMusic() {
  const { goToNextScene } = useSceneNavigation();

  return (
    <motion.div {...sceneTransition} className="flex h-full w-full flex-col bg-transparent">
      <MusicPicker onPick={goToNextScene} />
    </motion.div>
  );
}
