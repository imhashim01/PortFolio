import SectionHeading from "../components/SectionHeading";
import TimelineItem from "../components/TimelineItem";
import { education } from "../data/content";

export default function Education() {
  return (
    <div>
      <SectionHeading eyebrow="Academic Background" title="Education" index="02" />
      <div>
        {education.map((edu, i) => (
          <TimelineItem key={edu._id || i} item={edu} isLast={i === education.length - 1}>
            <p className="mt-3 text-sm text-ink-300 leading-relaxed">{edu.description}</p>
          </TimelineItem>
        ))}
      </div>
    </div>
  );
}
