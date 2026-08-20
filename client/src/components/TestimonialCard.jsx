import { motion } from "framer-motion";

export default function TestimonialCard({ testimonial }) {
  const initials = testimonial.name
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
      transition={{ duration: 0.45 }}
      className="glass-card p-5 min-w-[280px] sm:min-w-[320px] snap-start"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gold-500/10 text-gold-400 font-display font-semibold">
          {testimonial.avatar ? (
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.parentElement.textContent = initials;
              }}
            />
          ) : (
            initials
          )}
        </div>
        <h3 className="font-display text-base font-semibold text-ink-50">
          {testimonial.company || testimonial.name}
        </h3>
      </div>
      <p className="mt-4 text-sm text-ink-300 leading-relaxed line-clamp-3">
        {testimonial.quote}
      </p>
    </motion.div>
  );
}