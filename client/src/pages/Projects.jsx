import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/content";

export default function Portfolio() {
  return (
    <div>
      <SectionHeading eyebrow="Client-Based Work" title="Portfolio" index="05" />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p._id || i} project={p} index={i} />
        ))}
      </div>
    </div>
  );
}