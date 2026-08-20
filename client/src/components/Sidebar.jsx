import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHome, FaGraduationCap, FaBriefcase, FaTools, FaFolderOpen,
  FaCertificate, FaPhoneAlt, FaGithub, FaLinkedin, FaFacebook,
  FaInstagram, FaEnvelope, FaMobileAlt, FaBirthdayCake, FaMapMarkerAlt,
  FaBlog, FaIdCard,
} from "react-icons/fa";
import { profile as defaultProfile } from "../data/content";



const navItems = [
  { to: "/", label: "About", icon: FaHome, end: true },
  { to: "/education", label: "Education", icon: FaGraduationCap },
  { to: "/experience", label: "Experience", icon: FaBriefcase },
  { to: "/skills", label: "Skills", icon: FaTools },
  { to: "/projects", label: "Portfolio", icon: FaFolderOpen },
  { to: "/certificates", label: "Certificates", icon: FaCertificate },
  { to: "/resume", label: "Resume", icon: FaIdCard },
  { to: "/blog", label: "Blog", icon: FaBlog },
  { to: "/contact", label: "Contact", icon: FaPhoneAlt },
];

const socials = [
  { icon: FaGithub, key: "github" },
  { icon: FaLinkedin, key: "linkedin" },
  { icon: FaFacebook, key: "facebook" },
  { icon: FaInstagram, key: "instagram" },
];

export default function Sidebar({ profile = defaultProfile }) {
  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[300px] flex-col glass border-r border-white/[0.06] px-6 py-8 overflow-y-auto">
      {/* Profile */}
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <motion.div
            className="h-28 w-28 rounded-full overflow-hidden ring-2 ring-gold-500/60 shadow-goldGlow"
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 250 }}
          >
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-full w-full object-cover"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </motion.div>
          {profile.available && (
            <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full bg-emerald-400 ring-4 ring-ink-900 animate-pulse" />
          )}
        </div>

        <h1 className="mt-4 font-display text-xl font-semibold text-ink-50">
          {profile.name}
        </h1>
        <p className="eyebrow mt-1">{profile.role}</p>

        {profile.available && (
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-mono text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available for Freelance
          </span>
        )}
      </div>

      {/* Quick info */}
      <div className="mt-6 space-y-2.5 rounded-xl bg-white/[0.03] p-4 text-xs">
        <InfoRow icon={FaEnvelope} value={profile.email} />
        <InfoRow icon={FaMobileAlt} value={profile.phone} />
        <InfoRow icon={FaBirthdayCake} value={formatDate(profile.birthday)} />
        <InfoRow icon={FaMapMarkerAlt} value={profile.location} />
      </div>

      {/* Socials */}
      <div className="mt-5 flex justify-center gap-3">
        {socials.map(({ icon: Icon, key }) =>
          profile[key] ? (
            <a
              key={key}
              href={profile[key]}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-300 transition-all duration-200 hover:border-gold-500/60 hover:text-gold-400 hover:-translate-y-0.5"
              aria-label={key}
            >
              <Icon size={14} />
            </a>
          ) : null
        )}
      </div>

      

      {/* Nav */}
      <nav className="mt-8 flex-1 space-y-1">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl bg-gold-500/10 border border-gold-500/25"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-3">
                  <Icon size={15} />
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <p className="mt-6 text-center font-mono text-[10px] text-ink-400">
        © 2026 {profile.name}
      </p>
    </aside>
  );
}

function InfoRow({ icon: Icon, value }) {
  if (!value) return null;
  return (
    <div className="flex items-center gap-2.5 text-ink-300">
      <Icon className="text-gold-500/80 shrink-0" size={12} />
      <span className="truncate">{value}</span>
    </div>
  );
}

function formatDate(d) {
  if (!d) return "";
  try {
    return new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric" });
  } catch {
    return d;
  }
}
