import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import * as Icons from "react-icons/fa";
import { FaRocket } from "react-icons/fa";
import { about, profile, rotatingRoles, testimonials, clients } from "../data/content";
import TestimonialCard from "../components/TestimonialCard";
import ClientLogo from "../components/ClientLogo";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  const scrollRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setScrollProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-20">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl glass-card p-8 md:p-14">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl animate-floatSlow" />
        <motion.p variants={item} className="eyebrow">Hi, I'm</motion.p>
        <motion.h1 variants={item} className="mt-3 font-display text-4xl md:text-6xl font-semibold text-ink-50 leading-tight">
          {profile.name}
        </motion.h1>
        <motion.div variants={item} className="mt-3 h-8 font-mono text-lg md:text-2xl text-gold-400">
          <TypeAnimation
            sequence={rotatingRoles.flatMap((r) => [r, 1800])}
            wrapper="span"
            speed={50}
            deletionSpeed={65}
            repeat={Infinity}
          />
        </motion.div>
        <motion.p variants={item} className="mt-4 max-w-xl text-ink-300">
          Computer Science Student &middot; Freelancer building scalable, production-ready web applications.
        </motion.p>

        
      </section>

      {/* About paragraph */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <span className="eyebrow">Who I Am</span>
          <span className="gold-line flex-1" />
        </div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl text-ink-300 leading-relaxed text-[15px] md:text-base"
        >
          {about.paragraph}
        </motion.p>
      </section>

      {/* What I'm doing cards */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <span className="eyebrow">What I'm Doing</span>
          <span className="gold-line flex-1" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {about.highlights.map((h, i) => {
            const Icon = Icons[h.icon] || Icons.FaCode;
            return (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="glass-card p-6 transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400">
                  <Icon size={18} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-50">{h.title}</h3>
                <p className="mt-1.5 text-sm text-ink-300">{h.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      {testimonials?.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <span className="eyebrow">Kind Words</span>
            <span className="gold-line flex-1" />
            <h2 className="section-title">Testimonials</h2>
          </div>

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((t) => (
              <TestimonialCard key={t._id} testimonial={t} />
            ))}
          </div>

          {testimonials.length > 1 && (
            <div className="mt-5 h-1 w-full max-w-xs rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gold-500"
                style={{ width: `${Math.max(scrollProgress * 100, 8)}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          )}
        </section>
      )}

      {/* Clients */}
      {clients?.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <span className="eyebrow">Who I've Worked With</span>
            <span className="gold-line flex-1" />
            <h2 className="section-title">Clients</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 max-w-xl">
            {clients.map((c, i) => (
              <ClientLogo key={c._id} client={c} index={i} />
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
}