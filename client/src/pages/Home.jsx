import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaReact, FaJava, FaNodeJs, FaAws, FaDocker } from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { services } from "../data/services";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };

const techStack = [
  { name: "React JS",    icon: FaReact,      color: "#00b9ed" },
  { name: "Java",        icon: FaJava,       color: "#f84020" },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
  { name: "Node.js",     icon: FaNodeJs,     color: "#83CD29" },
  { name: "AWS",         icon: FaAws,        color: "#FF9900" },
  { name: "Docker",      icon: FaDocker,     color: "#2496ED" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-5 pt-20 overflow-hidden">

        {/* Background image + overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/hero-wave.jpg')` }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(180deg, rgba(22, 23, 23, 0.15) 0%, rgba(15, 16, 16, 0.35) 60%, #011217 100%),
              linear-gradient(90deg, rgba(24, 5, 2, 0.12) 0%, rgba(11,42,51,0) 40%),
              radial-gradient(circle at 70% 30%, rgba(18, 19, 19, 0.12), transparent 55%)
            `,
          }}
        />

        <motion.div initial="hidden" animate="show" variants={fadeUp}
          transition={{ duration: 0.7 }} className="relative z-10 max-w-4xl">

          <div className="inline-flex items-center gap-2 bg-ocean-500/10 border border-ocean-500/30 
            rounded-full px-5 py-2 mb-10 text-sm text-[#00a6ff] font-semibold">
            <span className="w-2 h-2 rounded-full bg-ocean-500 inline-block" />
            Building Scalable Digital Solutions
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-black leading-none mb-7">
            <span className="bg-gradient-to-r from-[#00a6ff] via-[#91d8fe] to-[#00a6ff] 
              bg-clip-text text-transparent">Building Powerful</span><br />
            <span className="text-[#00a6ff]">Software for</span><br />
            <span className="text-[#00a6ff]">Modern Businesses</span>
          </h1>

          <p className="text-[#ffff] text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
           We design and develop secure, scalable software solutions tailored to your business needs. From modern web applications to
            enterprise systems, our team delivers reliable technology that grows with your business.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/services"><Button>Start Your Project</Button></Link>
            <Link to="/contact"><Button variant="outline">Contact Our Team</Button></Link>
          </div>

          <div className="flex gap-3 justify-center flex-wrap mt-14">
            {techStack.map(({ name, icon: Icon, color }) => (
              <span key={name} className="flex items-center gap-2 bg-[#0E2C36] border border-[#1B4650]/60 
                rounded-lg px-4 py-2 text-sm text-#66C4FF] font-medium">
                <Icon style={{ color }} className="text-base" />
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-16 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { v: "50+",  l: "Projects shipped" },
            { v: "6",   l: "Countries served" },
            { v: "98%",  l: "Client retention" },
            { v: "24/7", l: "Technical Support" },
          ].map(s => (
            <div key={s.l} className="bg-#66C4FF] border border-[#1B4650]/40 
              rounded-xl p-6 text-center">
              <div className="font-display text-4xl font-extrabold text-ocean-500">{s.v}</div>
              <div className="text-[#7C99A0] text-sm mt-2 font-medium">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="py-20 px-5 bg-[#081F26]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest uppercase text-ocean-500 mb-3">What we do</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F7EDE8]">
              Our Software Development  <span className="text-ocean-500">Services</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}>
                <Card>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${s.color}1A`, border: `1px solid ${s.color}40` }}>
                    <s.icon style={{ color: s.color }} className="text-2xl" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#F7EDE8] mb-3">{s.title}</h3>
                  <p className="text-[#7C99A0] text-sm leading-relaxed mb-4">{s.desc}</p>
                  <div className="flex gap-2 flex-wrap">
                    {s.tech.map(t => (
                      <span key={t} className="bg-ocean-500/10 text-[#19A1A6] 
                        text-xs font-semibold px-3 py-1 rounded-full border border-ocean-500/20">{t}</span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services"><Button variant="outline">View all services →</Button></Link>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="py-24 px-5 text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-[#F7EDE8] mb-5">
          Ready to build something <span className="text-ocean-500">great?</span>
        </h2>
        <p className="text-[#93AEB4] mb-8 max-w-md mx-auto">
          Tell us about your project and we'll get back within 24 hours.
        </p>
        <Link to="/contact"><Button>Start a project →</Button></Link>
      </section>
    </>
  );
}