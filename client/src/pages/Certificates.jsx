import SectionHeading from "../components/SectionHeading";
import CertificateCard from "../components/CertificateCard";
import { certificates } from "../data/content";

export default function Certificates() {
  return (
    <div>
      <SectionHeading eyebrow="Recognition" title="Certificates" index="06" />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {certificates.map((c, i) => (
          <CertificateCard key={c._id || i} cert={c} index={i} />
        ))}
      </div>
    </div>
  );
}
