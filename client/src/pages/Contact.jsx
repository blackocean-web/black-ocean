import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaGlobe } from "react-icons/fa";
import { submitContact } from "../services/api";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };

const contactInfo = [
  { icon: FaEnvelope,     label: "Email",      value: "info@theblackoceanslabs.com", href: "mailto:info@theblackoceanslabs.com" },
  { icon: FaMapMarkerAlt, label: "HQ",         value: "Navi Mumbai, India" },
  { icon: FaGlobe,        label: "Works with", value: "Clients worldwide" },
];

export default function Contact() {
  // FIXED: Added "subject" to match backend Mongoose validation requirements
  const [form, setForm]     = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await submitContact(form);
      setStatus("success");
      // FIXED: Clears subject on successful form reset
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="pt-32 pb-24 px-5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Left info */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={fadeUp} transition={{ duration: 0.6 }}>
          <p className="text-xs font-bold tracking-widest uppercase text-[#BD151B] mb-3">Contact</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-[#12283F] mb-5">
            Ready to dive <span className="text-ocean-500">deep?</span>
          </h1>
          <div className="w-12 h-[3px] bg-ocean-500 rounded-sm my-5" />
          <p className="text-[#5B6B78] leading-relaxed mb-9">
            Whether you have a half-baked idea or a full spec, we'd love to hear.
            We respond within 24 hours.
          </p>

          {contactInfo.map(({ icon: Icon, label, value, href }) => {
            const row = (
              <div className="flex items-center gap-4 mb-5">
                <div className="w-11 h-11 rounded-lg bg-ocean-500/10 border border-ocean-500/30
                  flex items-center justify-center text-lg text-ocean-500 shrink-0">
                  <Icon />
                </div>
                <div>
                  <p className="text-[11px] text-[#5B6B78] font-bold tracking-wide uppercase mb-0.5">
                    {label}
                  </p>
                  <p className="text-[#12283F] text-sm">{value}</p>
                </div>
              </div>
            );

            return href ? (
              <a key={label} href={href} className="block hover:opacity-80 transition-opacity">
                {row}
              </a>
            ) : (
              <div key={label}>{row}</div>
            );
          })}
        </motion.div>

        {/* Form */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-xl p-9 shadow-lg" style={{ background: "#073245" }}>

          {status === "success" ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">🌊</div>
              <h3 className="font-display text-xl text-white mb-2.5">Message received!</h3>
              <p className="text-white/60 mb-6">We'll reply within 24 hours.</p>
              <button
                onClick={() => setStatus("idle")}
                className="text-sm text-ocean-500 font-semibold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-white/70 mb-2">
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  required
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full bg-white border border-transparent rounded-lg px-4 py-3
                    text-[#12283F] text-sm placeholder:text-[#94A3B8]
                    focus:outline-none focus:border-[#BD151B] focus:ring-1 focus:ring-[#BD151B]/50
                    transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-white/70 mb-2">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Email"
                  required
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  className="w-full bg-white border border-transparent rounded-lg px-4 py-3
                    text-[#12283F] text-sm placeholder:text-[#94A3B8]
                    focus:outline-none focus:border-[#BD151B] focus:ring-1 focus:ring-[#BD151B]/50
                    transition-colors"
                />
              </div>

              {/* FIXED: Added Subject Input Field to map cleanly with your DB schema */}
              <div>
                <label htmlFor="subject" className="block text-xs font-semibold text-white/70 mb-2">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="What is this regarding?"
                  required
                  value={form.subject}
                  onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                  className="w-full bg-white border border-transparent rounded-lg px-4 py-3
                    text-[#12283F] text-sm placeholder:text-[#94A3B8]
                    focus:outline-none focus:border-[#BD151B] focus:ring-1 focus:ring-[#BD151B]/50
                    transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-white/70 mb-2">
                  Your project
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us what you're building..."
                  required
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  className="w-full bg-white border border-transparent rounded-lg px-4 py-3
                    text-[#12283F] text-sm placeholder:text-[#94A3B8] resize-none
                    focus:outline-none focus:border-[#BD151B] focus:ring-1 focus:ring-[#BD151B]/50
                    transition-colors"
                />
              </div>

              {status === "error" && (
                <p role="alert" className="text-[#FF6B6B] text-sm">
                  Something went wrong. Please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="bg-[#BD151B] hover:bg-[#a51218] disabled:opacity-60
                  disabled:cursor-not-allowed text-white font-semibold text-sm
                  rounded-lg py-3.5 transition-colors"
              >
                {status === "loading" ? "Sending..." : "Send message →"}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
