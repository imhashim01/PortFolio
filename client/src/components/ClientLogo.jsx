import { motion } from "framer-motion";

export default function ClientLogo({ client, index = 0 }) {
  const initials = client.name
    ?.split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="flex flex-col items-center gap-3 grayscale opacity-70 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
    >
      <div className="flex h-24 w-full items-center justify-center rounded-2xl glass-card p-4">
        {client.logo ? (
          <img
            src={client.logo}
            alt={client.name}
            className="max-h-full max-w-full object-contain"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        ) : (
          <span className="font-display text-2xl font-bold text-ink-300">{initials}</span>
        )}
      </div>
      <span className="font-mono text-xs text-ink-400">{client.name}</span>
    </motion.div>
  );
}