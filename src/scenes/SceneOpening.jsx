import { motion } from "framer-motion";
import OpeningGreeting from "../components/opening/OpeningGreeting";
import FloatingHearts from "../components/common/FloatingHearts";
import { sceneTransition } from "../utils/animationVariants";
import { useSceneNavigation } from "../hooks/useSceneNavigation";

export default function SceneOpening() {
  const { goToNextScene } = useSceneNavigation();

  return (
    <motion.div
      {...sceneTransition}
      className="relative flex h-full w-full flex-col bg-transparent"
    >
      <FloatingHearts count={10} />
      <OpeningGreeting onDone={goToNextScene} />
    </motion.div>
  );
}
