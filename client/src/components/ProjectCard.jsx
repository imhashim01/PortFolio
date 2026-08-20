import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaFolderOpen } from "react-icons/fa";

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      className="group glass-card overflow-hidden transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1.5"
    >
      <div className="relative h-48 w-full overflow-hidden bg-ink-800">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        ) : null}
        <div className="absolute inset-0 flex items-center justify-center text-ink-500 -z-10">
          <FaFolderOpen size={34} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-ink-50">{project.title}</h3>
        {project.subtitle && (
          <p className="mt-0.5 text-xs font-mono text-gold-400/90">{project.subtitle}</p>
        )}
        <p className="mt-3 text-sm text-ink-300 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {!!project.tags?.length && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gold-500/25 bg-gold-500/[0.06] px-2.5 py-1 font-mono text-[10px] text-gold-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex-1 justify-center py-2 text-xs"
            >
              <FaGithub size={13} /> Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex-1 justify-center py-2 text-xs"
            >
              <FaExternalLinkAlt size={11} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
