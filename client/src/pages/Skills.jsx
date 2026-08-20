import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import SkillBar from "../components/SkillBar";
import { skills } from "../data/content";

export default function Skills() {
  return (
    <div>
      <SectionHeading eyebrow="What I Work With" title="Skills" index="04" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(skills).map(([category, list], i) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="glass-card p-6"
          >
            <h3 className="font-display text-base font-semibold text-gold-400 mb-5">{category}</h3>
            <div className="space-y-5">
              {list.map((s) => (
                <SkillBar key={s.name} name={s.name} level={s.level} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
