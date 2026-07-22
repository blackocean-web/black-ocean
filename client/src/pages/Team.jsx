import { motion } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import SectionLabel from "../components/ui/SectionLabel";
import { team } from "../data/team";

export default function Team() {
  return (
    <>
      <section className="pt-32 pb-16 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <SectionLabel>The crew</SectionLabel>
            <h1 className="font-display text-5xl font-bold text-[#12283F]">
              The people behind the <span className="text-ocean-500">ocean</span>
            </h1>
          </div>
          <p className="text-[#5B6B78] text-center max-w-xl mx-auto leading-relaxed mb-16">
            No layers between you and the people building your product. Every engineer,
            designer, and architect here works directly with clients — the person who
            scopes your project is the person you'll be talking to in month six.
          </p>

          {/* Team stats */}
          <div className="grid grid-cols-3 max-w-lg mx-auto gap-6 mb-16">
            <div className="text-center">
              <div className="font-display text-3xl font-extrabold text-[#12283F]">{team.length}</div>
              <div className="text-[#5B6B78] text-xs mt-1">Team members</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-extrabold text-[#12283F]">4</div>
              <div className="text-[#5B6B78] text-xs mt-1">Disciplines</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-extrabold text-[#12283F]">100%</div>
              <div className="text-[#5B6B78] text-xs mt-1">Senior, in-house</div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-[#E5EAF0] rounded-2xl p-7 text-center shadow-sm
                  hover:border-[#BD151B]/30 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <div style={{ background: m.color + "20", border: `2px solid ${m.color}40`, color: m.color }}
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 
                    text-xl font-display font-bold">
                  {m.initials}
                </div>
                <h3 className="font-display font-bold text-[#12283F] mb-1">{m.name}</h3>
                <p className="text-ocean-500 text-xs font-bold tracking-wider uppercase mb-4">{m.role}</p>
                <div className="flex items-center justify-center gap-3">
                  <button type="button" aria-label={`${m.name} on LinkedIn`}
                    className="w-8 h-8 rounded-full bg-[#F5F8FA] border border-[#E5EAF0] flex items-center
                      justify-center text-[#5B6B78] hover:text-ocean-500 hover:border-ocean-500/30 transition-colors">
                    <FaLinkedin className="text-sm" />
                  </button>
                  <button type="button" aria-label={`${m.name} on GitHub`}
                    className="w-8 h-8 rounded-full bg-[#F5F8FA] border border-[#E5EAF0] flex items-center
                      justify-center text-[#5B6B78] hover:text-[#12283F] hover:border-[#12283F]/20 transition-colors">
                    <FaGithub className="text-sm" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join us CTA */}
      <section className="py-20 px-5 text-center" style={{ background: "#073245" }}>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
          Want to be next on this page?
        </h2>
        <p className="text-white/60 mb-8 max-w-md mx-auto">
          We're always open to hearing from senior engineers and designers who care
          about the same things we do.
        </p>
        <Link to="/careers"><Button variant="outline-light">See open roles →</Button></Link>
      </section>
    </>
  );
}