import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaRegCalendar, FaRegClock } from "react-icons/fa";
import { blogs } from "../data/blogs";

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogs.find((b) => b.slug === slug);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-gold-400 hover:text-gold-300 mb-8">
        <FaArrowLeft size={12} /> Back to Blog
      </Link>

      {post.cover && (
        <div className="relative h-56 md:h-80 w-full overflow-hidden rounded-2xl mb-8">
          <img src={post.cover} alt={post.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
        </div>
      )}

      <div className="flex items-center gap-4 text-xs font-mono text-ink-400 mb-3">
        <span className="flex items-center gap-1.5"><FaRegCalendar size={11} /> {formatDate(post.date)}</span>
        <span className="flex items-center gap-1.5"><FaRegClock size={11} /> {post.readTime}</span>
      </div>

      <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink-50 leading-tight">
        {post.title}
      </h1>

      {!!post.tags?.length && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-gold-500/25 bg-gold-500/[0.06] px-2.5 py-1 font-mono text-[10px] text-gold-300">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-8 max-w-3xl space-y-5 text-[15px] leading-relaxed text-ink-200">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </motion.article>
  );
}

function formatDate(d) {
  try {
    return new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  } catch {
    return d;
  }
}