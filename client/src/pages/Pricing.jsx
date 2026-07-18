import { useState } from "react";
import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import SectionLabel from "../components/ui/SectionLabel";

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

// NOTE: all prices below are placeholders — replace with real figures before launch.
const TIERS = [
  {
    name: "Starter",
    tag: "For small projects",
    monthly: 2500,
    annual: 2000,
    desc: "A focused engagement for a single product or feature build.",
    features: [
      "1 dedicated engineer",
      "Up to 20 hrs/week",
      "Weekly progress demos",
      "Slack + email support",
      "Standard SLA (48hr response)",
    ],
    cta: "Start Your Project",
    ctaVariant: "outline",
    featured: false,
  },
  {
    name: "Growth",
    tag: "Most popular",
    monthly: 6000,
    annual: 4800,
    desc: "An embedded team for products that need to move fast and stay stable.",
    features: [
      "2–3 dedicated engineers",
      "Full-time coverage",
      "Daily async standups",
      "Priority Slack support",
      "Fast-track SLA (4hr response)",
      "Quarterly architecture review",
    ],
    cta: "Talk to Sales",
    ctaVariant: "primary",
    featured: true,
  },
  {
    name: "Enterprise",
    tag: "Custom scope",
    monthly: null,
    annual: null,
    desc: "For organizations with compliance needs, multiple teams, or ongoing platform work.",
    features: [
      "Custom team size",
      "Dedicated engagement lead",
      "Compliance support (SOC 2, HIPAA)",
      "Custom SLA & contract terms",
      "On-site/on-call options",
    ],
    cta: "Contact Us",
    ctaVariant: "outline",
    featured: false,
  },
];

const FAQS = [
  { q: "Are these prices per month, and what's included?",
    a: "Yes — pricing is a monthly retainer covering dedicated engineering time. It includes planning, development, code review, and the support level listed per tier. Infrastructure costs (hosting, third-party services) are billed separately at cost." },
  { q: "Can I switch tiers later?",
    a: "Yes, at the start of any billing cycle. Most clients start on Starter or Growth and scale up as scope grows — we'll flag it if we think you're outgrowing your current tier." },
  { q: "What's the difference between monthly and annual billing?",
    a: "Annual billing is prepaid for the year and comes at a discounted effective monthly rate, shown above. Monthly billing has no long-term commitment." },
  { q: "Do you require a long-term contract?",
    a: "No. Starter and Growth are month-to-month unless you choose annual billing for the discount. Enterprise engagements typically have custom terms." },
  { q: "What happens if we need to pause or cancel?",
    a: "Give us 2 weeks' notice. We'll wrap up in-flight work and hand off cleanly — documentation, credentials, and a short handoff call are included." },
];

function formatPrice(n) {
  return n.toLocaleString("en-US");
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <section className="pt-32 pb-16 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <SectionLabel>Pricing</SectionLabel>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-[#12283F] mb-5">
            Simple pricing, <span className="text-[#BD151B]">senior engineers</span>
          </h1>
          <p className="text-[#5B6B78] leading-relaxed mb-10">
            No hidden fees, no surprise scope creep. Pick the level of coverage your
            project needs — every tier gets the same code quality, just different bandwidth.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 bg-[#F5F8FA] border border-[#E5EAF0] rounded-full p-1.5">
            <button
              onClick={() => setAnnual(false)}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: !annual ? "#12283F" : "transparent",
                color: !annual ? "#ffffff" : "#5B6B78",
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2"
              style={{
                background: annual ? "#12283F" : "transparent",
                color: annual ? "#ffffff" : "#5B6B78",
              }}
            >
              Annual
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: annual ? "rgba(255,255,255,0.15)" : "rgba(189,21,27,0.1)",
                  color: annual ? "#ffffff" : "#BD151B" }}>
                Save 20%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="pb-24 px-5">
        <div className="grid-3 max-w-5xl mx-auto items-start">
          {TIERS.map((t, i) => (
            <motion.div key={t.name} initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp} transition={{ delay: i * 0.1, duration: 0.5 }}>
              <div className={`card center${t.featured ? " featured" : ""}`}>
                <span className="tag">{t.tag}</span>
                <h3>{t.name}</h3>
                {t.monthly ? (
                  <div className="price">
                    ${formatPrice(annual ? t.annual : t.monthly)}
                    <span> /mo{annual ? ", billed annually" : ""}</span>
                  </div>
                ) : (
                  <div className="price">Custom<span> &nbsp;</span></div>
                )}
                <p>{t.desc}</p>
                <ul>
                  {t.features.map(f => (
                    <li key={f}><FaCheck /> {f}</li>
                  ))}
                </ul>
                <Link to="/contact">
                  <Button variant={t.ctaVariant}>{t.cta}</Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust strip */}
        <div className="max-w-3xl mx-auto mt-16 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {["No long-term lock-in", "Cancel with 2 weeks' notice", "Same senior engineers throughout"].map(t => (
            <div key={t} className="flex items-center gap-2 text-[#5B6B78] text-sm font-medium">
              <span className="w-5 h-5 rounded-full bg-ocean-500/15 border border-ocean-500/30
                flex items-center justify-center text-ocean-500 text-[10px] shrink-0">
                <FaCheck />
              </span>
              {t}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-5" style={{ background: "#F5F8FA" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-[#BD151B] mb-3">FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#12283F]">
              Questions, <span className="text-ocean-500">answered</span>
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            {FAQS.map(f => (
              <div key={f.q} className="bg-white border border-[#E5EAF0] rounded-xl p-6 shadow-sm">
                <h3 className="font-display font-bold text-[#12283F] mb-2">{f.q}</h3>
                <p className="text-[#5B6B78] text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-5 text-center bg-white">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-[#12283F] mb-5">
          Not sure which tier <span className="text-ocean-500">fits?</span>
        </h2>
        <p className="text-[#5B6B78] mb-8 max-w-md mx-auto">
          Tell us about your project and we'll recommend the right level of coverage —
          no pressure, no hard sell.
        </p>
        <Link to="/contact"><Button>Talk to our team →</Button></Link>
      </section>
    </>
  );
}