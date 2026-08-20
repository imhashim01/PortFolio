import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight, FaRegCalendar, FaRegClock } from "react-icons/fa";

export default function BlogCard({ post, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      className="group glass-card overflow-hidden transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1.5"
    >
      <div className="relative h-44 w-full overflow-hidden bg-ink-800">
        {post.cover && (
          <img
            src={post.cover}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
      </div>

      <div className="p-5">
        <div className="flex items-center gap-3 text-[11px] font-mono text-ink-400">
          <span className="flex items-center gap-1"><FaRegCalendar size={10} /> {formatDate(post.date)}</span>
          <span className="flex items-center gap-1"><FaRegClock size={10} /> {post.readTime}</span>
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold text-ink-50 leading-snug">
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-ink-300 leading-relaxed line-clamp-2">{post.excerpt}</p>

        {!!post.tags?.length && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gold-500/25 bg-gold-500/[0.06] px-2.5 py-1 font-mono text-[10px] text-gold-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <Link
          to={`/blog/${post.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-all group-hover:gap-3"
        >
          Read Post <FaArrowRight size={11} />
        </Link>
      </div>
    </motion.div>
  );
}

function formatDate(d) {
  try {
    return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  } catch {
    return d;
  }
}