import { motion } from "framer-motion";
import TimelineGallery from "./TimelineGallery";

// Satu momen di timeline, teranimasi saat masuk viewport (FR-21, scroll-triggered).
export default function TimelineSection({ moment }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="mx-auto flex w-full max-w-md flex-col gap-3 rounded-2xl bg-davel-white p-5 shadow-sm"
    >
      {moment.banner && (
        <img
          src={moment.banner}
          alt={moment.title}
          className="h-48 w-full rounded-xl object-cover"
        />
      )}
      <h3 className="font-display text-lg font-semibold text-davel-rose">{moment.title}</h3>
      <p className="text-sm leading-relaxed text-davel-ink-soft sm:text-base">
        {moment.description}
      </p>
      <TimelineGallery photos={moment.photos} />
    </motion.section>
  );
}
