import SectionHeading from "../components/SectionHeading";
import BlogCard from "../components/BlogCard";
import { blogs } from "../data/blogs";

export default function Blog() {
  const sorted = [...blogs].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div>
      <SectionHeading eyebrow="Writing" title="Blog" index="08" />
      {sorted.length === 0 ? (
        <p className="text-sm text-ink-400">No posts yet — check back soon.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {sorted.map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}