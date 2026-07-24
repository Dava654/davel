import { useRef, useState } from "react";
import { motion } from "framer-motion";

// Tombol "Engga" yang kabur saat kursor/sentuhan mendekat (FR-25/26),
// tapi tetap dibatasi dalam viewport (FR-27).
const FLEE_RADIUS = 90;

export default function FleeButton({ label, onFlee }) {
  const containerRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const flee = (clientX, clientY) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();

    const btnCenterX = rect.left + rect.width / 2 + pos.x;
    const btnCenterY = rect.top + rect.height / 2 + pos.y;
    const dist = Math.hypot(clientX - btnCenterX, clientY - btnCenterY);

    if (dist < FLEE_RADIUS) {
      const maxX = 100;
      const maxY = 60;
      setPos({
        x: (Math.random() - 0.5) * 2 * maxX,
        y: (Math.random() - 0.5) * 2 * maxY,
      });
      onFlee?.();
    }
  };

  return (
    <motion.button
      ref={containerRef}
      type="button"
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 300 }}
      onMouseMove={(e) => flee(e.clientX, e.clientY)}
      onTouchStart={(e) => {
        const t = e.touches[0];
        if (t) flee(t.clientX, t.clientY);
      }}
      className="rounded-full bg-davel-lavender px-6 py-3 font-display font-semibold text-davel-ink shadow-md"
    >
      {label}
    </motion.button>
  );
}
