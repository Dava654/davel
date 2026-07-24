import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import QuestionCard from "../components/ending/QuestionCard";
import AnswerSlider from "../components/slider/AnswerSlider";
import MessageBox from "../components/slider/MessageBox";
import { sliderQuestions } from "../content/questions";
import { sceneTransition } from "../utils/animationVariants";
import { useSceneNavigation } from "../hooks/useSceneNavigation";
import { useApp } from "../context/AppContext";
import FloatingHearts from "../components/common/FloatingHearts";

// Scene 6-8 digabung: Ending Question -> Slider Questions -> Free Text (FR-24..FR-32).
const STEPS = ["question", "sliders", "freeText"];

export default function SceneEnding() {
  const [step, setStep] = useState(0);
  const { state, dispatch } = useApp();
  const { goToNextScene } = useSceneNavigation();

  const sliders = state.answers.sliders;
  const freeText = state.answers.freeText;

  const setSlider = (id, value) => dispatch({ type: "SET_SLIDER_ANSWER", questionId: id, value });
  const setFreeText = (text) => dispatch({ type: "SET_FREE_TEXT", text });

  const goNextStep = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1);
    else goToNextScene();
  };

  return (
    <motion.div
      {...sceneTransition}
      className="relative flex h-full w-full flex-col justify-center bg-transparent p-6 overflow-y-auto"
    >
      <FloatingHearts count={8} />

      <AnimatePresence mode="wait">
        {STEPS[step] === "question" && (
          <motion.div key="question" exit={{ opacity: 0 }} className="h-full z-10">
            <QuestionCard onYes={goNextStep} />
          </motion.div>
        )}

        {STEPS[step] === "sliders" && (
          <motion.div
            key="sliders"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="mx-auto flex w-full max-w-sm flex-col justify-center gap-4 z-10"
          >
            <div className="flex flex-col gap-3">
              {sliderQuestions.map((q) => (
                <AnswerSlider
                  key={q.id}
                  question={q}
                  value={sliders[q.id] ?? q.min}
                  onChange={(v) => setSlider(q.id, v)}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNextStep}
              className="mt-2 w-full rounded-xl bg-davel-rose py-3 font-display font-semibold text-white shadow-md hover:bg-opacity-95 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Lanjut ➔
            </button>
          </motion.div>
        )}

        {STEPS[step] === "freeText" && (
          <motion.div
            key="freeText"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="mx-auto flex w-full max-w-sm flex-col justify-center gap-4 z-10"
          >
            <MessageBox value={freeText} onChange={setFreeText} />
            <button
              type="button"
              onClick={goNextStep}
              className="w-full rounded-xl bg-davel-rose py-3 font-display font-semibold text-white shadow-md hover:bg-opacity-95 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Lanjut ke Ringkasan ➔
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
