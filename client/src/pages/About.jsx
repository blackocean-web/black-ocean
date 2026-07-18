import { motion } from "framer-motion";
import { FaBolt, FaShieldAlt, FaComments, FaHandshake } from "react-icons/fa";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import SectionLabel from "../components/ui/SectionLabel";

const STATS = [
  { v: "2019", l: "Founded" },
  { v: "60+",  l: "Clients served" },
  { v: "18",   l: "Engineers on the team" },
  { v: "97%",  l: "Client retention" },
];

const VALUES = [
  { icon: FaBolt, title: "Startup-speed delivery",
    desc: "Small senior teams, tight feedback loops, no committee sign-offs slowing down a two-line fix." },
  { icon: FaShieldAlt, title: "Enterprise-grade quality",
    desc: "The same code review standards, test coverage, and security practices whether you're a five-person startup or a Fortune 500." },
  { icon: FaComments, title: "Transparent communication",
    desc: "You talk to the engineers building your product, not an account manager relaying messages. Weekly demos, no surprises." },
  { icon: FaHandshake, title: "Long-term partnership",
    desc: "Most of our clients stay for years, not one project. We build things we're still comfortable maintaining in three years." },
];

const MILESTONES = [
  { year: "2019", text: "Black Ocean founded by two engineers tired of watching agencies overpromise and underdeliver." },
  { year: "2021", text: "Crossed our first enterprise fintech contract, bringing SOC 2-aligned practices into every engagement since." },
  { year: "2023", text: "Grew past 10 full-time engineers and opened up healthtech and e-commerce as core practice areas." },
  { year: "2026", text: "Now a team of 18, working with clients across fintech, healthtech, e-commerce, and SaaS." },
];

export default function About() {
  return (
    <>
      <section className="pt-32 pb-20 px-5">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel>About us</SectionLabel>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-[#12283F] mb-6">
              Born in the deep,<br /> <span className="text-[#BD151B]">built to surface.</span>
            </h1>
            <div className="w-12 h-1 bg-gradient-to-r from-ocean-500 to-cyan-400 rounded-full mb-7" />
            <p className="text-[#5B6B78] leading-relaxed mb-5">
              Black Ocean was founded on a single belief: great software is invisible. 
              It just works — fast, reliable, and secure.
            </p>
            <p className="text-[#5B6B78] leading-relaxed mb-5">
              We are engineers, designers, and architects who've built systems at scale 
              for fintech, healthtech, e-commerce, and SaaS. Our core stack is React and 
              Java — chosen for performance and longevity, not trends.
            </p>
            <p className="text-[#5B6B78] leading-relaxed">
              No account-manager layers, no offshore handoffs halfway through a build.
              The people who scope your project are the same people who ship it —
              and who answer when something needs fixing three years later.
            </p>
          </motion.div>

          {/* Code block */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="bg-[#0a1628] rounded-2xl border border-[#1e3a5f]/40 p-8 font-mono">
              <div className="flex gap-2 mb-5">
                {["#ff5f57","#febc2e","#28c840"].map(c =>
                  <div key={c} style={{ background: c }} className="w-3 h-3 rounded-full" />)}
              </div>
              {[
                ["// Black Ocean stack",   "text-slate-600"],
                ["const stack = {",        "text-slate-300"],
                ['  frontend: "React 19",',"text-sky-400"],
                ['  backend: "Java 21",',  "text-emerald-400"],
                ['  infra: "AWS + K8s",',  "text-violet-400"],
                ['  quality: "10/10",',    "text-orange-400"],
                ["};",                     "text-slate-300"],
                ["",                       ""],
                ["blackOcean.ship();",     "text-ocean-500"],
                ["// ✅ Deployed",         "text-slate-600"],
              ].map(([line, cls], i) => (
                <div key={i} className={`text-sm leading-7 ${cls}`}>{line}</div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats band */}
      <section className="py-16 px-5" style={{ background: "#073245" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(s => (
            <div key={s.l} className="text-center">
              <div className="font-display text-3xl md:text-4xl font-extrabold text-white">{s.v}</div>
              <div className="text-white/60 text-sm mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How we work */}
      <section className="py-24 px-5 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-[#BD151B] mb-3">How we work</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#12283F]">
              What you actually get, <span className="text-ocean-500">every time</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white border border-[#E5EAF0] rounded-xl p-6 shadow-sm">
                <div className="w-11 h-11 rounded-lg bg-[#BD151B]/10 border border-[#BD151B]/25
                  flex items-center justify-center text-[#BD151B] text-lg mb-4">
                  <Icon />
                </div>
                <h3 className="font-display text-base font-bold text-[#12283F] mb-2">{title}</h3>
                <p className="text-[#5B6B78] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-5" style={{ background: "#F5F8FA" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-[#BD151B] mb-3">Our story</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#12283F]">
              From two engineers to <span className="text-ocean-500">a full studio</span>
            </h2>
          </div>
          <div className="flex flex-col gap-8">
            {MILESTONES.map(m => (
              <div key={m.year} className="flex gap-6 items-start">
                <div className="font-display text-lg font-bold text-[#BD151B] w-16 shrink-0">{m.year}</div>
                <div className="border-l-2 border-[#E5EAF0] pl-6 pb-2">
                  <p className="text-[#5B6B78] leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-5 text-center bg-white">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-[#12283F] mb-5">
          Want to work with a team like <span className="text-ocean-500">this?</span>
        </h2>
        <p className="text-[#5B6B78] mb-8 max-w-md mx-auto">
          Tell us about your project and we'll get back within 24 hours.
        </p>
        <Link to="/contact"><Button>Start a project →</Button></Link>
      </section>
    </>
  );
}