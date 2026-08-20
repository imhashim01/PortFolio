import SectionHeading from "../components/SectionHeading";
import TimelineItem from "../components/TimelineItem";
import { experience } from "../data/content";

const focusAreas = ["Frontend Development", "Backend Development", "Database Design", "API Integration"];

export default function Experience() {
  return (
    <div>
      <SectionHeading eyebrow="Where I've Worked" title="Experience" index="03" />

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

      <div className="mt-4 flex flex-wrap gap-2">
        {focusAreas.map((f) => (
          <span
            key={f}
            className="rounded-full border border-gold-500/25 bg-gold-500/[0.06] px-3 py-1.5 font-mono text-[11px] text-gold-300"
          >
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}
