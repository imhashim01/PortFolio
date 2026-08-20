import { motion } from "framer-motion";
import * as Icons from "react-icons/fa";

export default function TimelineItem({ item, isLast, children }) {
  const Icon = Icons[item.icon] || Icons.FaCircle;

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="relative pl-14"
    >
      {!isLast && (
        <span className="absolute left-[19px] top-11 bottom-[-2rem] w-px bg-gradient-to-b from-gold-500/40 to-transparent" />
      )}
      <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full glass border-gold-500/30 text-gold-400 shadow-goldGlow">
        <Icon size={16} />
      </span>

      <div className="glass-card p-5 mb-8 transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-0.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-ink-50">{item.title}</h3>
          <span className="font-mono text-[11px] text-gold-400/90 whitespace-nowrap">{item.period}</span>
        </div>
        <p className="mt-0.5 text-sm text-gold-500/80">{item.institution || item.company}</p>
        {children}
      </div>
    </motion.div>
  );
}
