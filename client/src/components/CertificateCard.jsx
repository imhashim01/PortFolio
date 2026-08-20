import { motion } from "framer-motion";
import { FaCertificate } from "react-icons/fa";

export default function CertificateCard({ cert, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 6) * 0.06 }}
      className="group glass-card overflow-hidden transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1"
    >
      <div className="relative h-40 bg-ink-800 overflow-hidden">
        {cert.image ? (
          <img
            src={cert.image}
            alt={cert.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        ) : null}
        <div className="absolute inset-0 flex items-center justify-center text-gold-500/30 -z-10">
          <FaCertificate size={40} />
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-display text-base font-semibold text-ink-50">{cert.title}</h3>
        <p className="mt-1 text-xs text-ink-300">{cert.issuer}</p>
        <span className="mt-2 inline-block font-mono text-[10px] text-gold-400/90">{cert.date}</span>
      </div>
    </motion.div>
  );
}
