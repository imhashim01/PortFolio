import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaEnvelope, FaMobileAlt, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa";
import { profile } from "../data/content";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // No backend to receive submissions, so this opens the visitor's email
  // client with the message pre-filled. To collect messages directly on
  // your site instead, wire this form up to a service like EmailJS or
  // Formspree (both work from the frontend only, no server required).
  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject || `Portfolio inquiry from ${form.name}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    toast.success("Opening your email client...");
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-10">
        <span className="font-mono text-xs text-gold-500/70">07</span>
        <span className="eyebrow">Get In Touch</span>
        <span className="gold-line flex-1" />
        <h2 className="section-title">Contact</h2>
      </div>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card overflow-hidden mb-8"
      >
        <iframe
          title="Location Map"
          src="https://www.google.com/maps?q=Gujrat,+Punjab,+Pakistan&output=embed"
          width="100%"
          height="320"
          style={{ border: 0, filter: "grayscale(0.3) invert(0.92) contrast(0.9)" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="lg:col-span-3 glass-card p-6 md:p-8 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>
          <Field label="Subject" name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" />
          <div>
            <label className="mb-1.5 block text-xs font-mono text-gold-500/80">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Tell me about your project..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-50 placeholder:text-ink-400 outline-none transition-colors focus:border-gold-500/50"
            />
          </div>
          <button type="submit" className="btn-gold w-full justify-center">
            <FaPaperPlane size={13} /> Send Message
          </button>
        </motion.form>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 glass-card p-6 md:p-8 space-y-5"
        >
          <DetailRow icon={FaEnvelope} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
          <DetailRow icon={FaMobileAlt} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
          <DetailRow icon={FaMapMarkerAlt} label="Address" value={profile.location} />

          <div className="pt-2 flex gap-3">
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1 justify-center py-2.5 text-xs">
                <FaGithub size={13} /> GitHub
              </a>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1 justify-center py-2.5 text-xs">
                <FaLinkedin size={13} /> LinkedIn
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-mono text-gold-500/80">{label}</label>
      <input
        {...props}
        required
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-50 placeholder:text-ink-400 outline-none transition-colors focus:border-gold-500/50"
      />
    </div>
  );
}

function DetailRow({ icon: Icon, label, value, href }) {
  if (!value) return null;
  const content = (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400">
        <Icon size={15} />
      </span>
      <div>
        <p className="text-xs font-mono text-ink-400">{label}</p>
        <p className="text-sm text-ink-100">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} className="block transition-opacity hover:opacity-80">{content}</a> : content;
}
