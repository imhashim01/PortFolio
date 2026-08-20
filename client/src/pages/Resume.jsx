import { motion } from "framer-motion";
import { FaFileDownload } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import TimelineItem from "../components/TimelineItem";
import SkillBar from "../components/SkillBar";
import ProjectCard from "../components/ProjectCard";
import CertificateCard from "../components/CertificateCard";
import {
  profile, education, experience, skills, resumeProjects, certificates,
} from "../data/content";

export default function Resume() {
  return (
    <div className="space-y-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <SectionHeading eyebrow="Full Overview" title="Resume" index="09" />
        <a href={profile.resumeUrl} download className="btn-gold shrink-0">
          <FaFileDownload size={13} /> Download PDF
        </a>
      </div>

      {/* Education */}
      <section>
        <h3 className="font-display text-xl font-semibold text-gold-400 mb-6">Education</h3>
        <div>
          {education.map((edu, i) => (
            <TimelineItem key={edu._id || i} item={edu} isLast={i === education.length - 1}>
              <p className="mt-3 text-sm text-ink-300 leading-relaxed">{edu.description}</p>
            </TimelineItem>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <h3 className="font-display text-xl font-semibold text-gold-400 mb-6">Experience</h3>
        <div>
          {experience.map((exp, i) => (
            <TimelineItem key={exp._id || i} item={exp} isLast={i === experience.length - 1}>
              <ul className="mt-3 space-y-1.5">
                {exp.points?.map((p, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-ink-300">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </TimelineItem>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <h3 className="font-display text-xl font-semibold text-gold-400 mb-6">Skills</h3>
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
              <h4 className="font-display text-base font-semibold text-ink-50 mb-5">{category}</h4>
              <div className="space-y-5">
                {list.map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section>
        <h3 className="font-display text-xl font-semibold text-gold-400 mb-6">Projects</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {resumeProjects.map((p, i) => (
            <ProjectCard key={p._id || i} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* Certificates */}
      <section>
        <h3 className="font-display text-xl font-semibold text-gold-400 mb-6">Certificates</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {certificates.map((c, i) => (
            <CertificateCard key={c._id || i} cert={c} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}