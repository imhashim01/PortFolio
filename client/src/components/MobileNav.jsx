import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHome, FaGraduationCap, FaBriefcase, FaTools, FaFolderOpen,
  FaCertificate, FaPhoneAlt, FaBars, FaTimes, FaGithub, FaLinkedin,
  FaFacebook, FaInstagram, FaBlog, FaIdCard,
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

export default function MobileNav({ profile = defaultProfile }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between glass border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-gold-500/50"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
          <span className="font-display text-sm font-semibold text-ink-50">
            {profile.name}
          </span>
        </div>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gold-400"
        >
          <FaBars size={15} />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-ink-950/90 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="flex h-full flex-col px-6 py-8"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow">Menu</span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gold-400"
                >
                  <FaTimes size={15} />
                </button>
              </div>

              <nav className="mt-8 flex-1 space-y-1.5">
                {navItems.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `nav-link text-base ${isActive ? "active bg-gold-500/10 border border-gold-500/25" : ""}`
                    }
                  >
                    <Icon size={16} /> {label}
                  </NavLink>
                ))}
              </nav>

              

              <div className="mt-5 flex justify-center gap-3">
                {[
                  [FaGithub, profile.github],
                  [FaLinkedin, profile.linkedin],
                  [FaFacebook, profile.facebook],
                  [FaInstagram, profile.instagram],
                ].map(([Icon, href], i) =>
                  href ? (
                    <a
                      key={i}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-300 hover:text-gold-400"
                    >
                      <Icon size={14} />
                    </a>
                  ) : null
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
