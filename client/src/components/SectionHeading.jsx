import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-6"
    >
      <div className="flex items-center gap-3">
        {index && <span className="font-mono text-xs text-gold-500/70">{index}</span>}
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="mt-2 flex items-center gap-4">
        <h2 className="section-title">{title}</h2>
        <span className="gold-line hidden sm:block flex-1" />
      </div>
    </motion.div>
  );
}
