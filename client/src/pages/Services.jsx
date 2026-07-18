import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaCheck } from "react-icons/fa";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import { serviceCategories } from "../data/serviceCategories";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };

function CategoryAccordion({ category, isOpen, onToggle }) {
  const Icon = category.icon;

  return (
    <div className={`bg-white border rounded-xl overflow-hidden shadow-sm transition-colors duration-300
      ${isOpen ? "border-[#BD151B]/30" : "border-[#E5EAF0]"}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-6 text-left"
      >
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${category.color}1A`, border: `1px solid ${category.color}40` }}
          >
            <Icon style={{ color: category.color }} className="text-xl" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display text-lg font-bold text-[#12283F]">{category.title}</h3>
              <span
                className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full"
                style={{ color: category.color, background: `${category.color}1A`, border: `1px solid ${category.color}40` }}
              >
                {category.badge}
              </span>
            </div>
            <p className="text-[#5B6B78] text-xs">{category.items.length} services</p>
          </div>
        </div>

        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-ocean-500 shrink-0"
        >
          <FaChevronDown />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-1 grid sm:grid-cols-2 gap-3 border-t border-[#E5EAF0] mx-6 pt-4">
              {category.items.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <FaCheck className="text-ocean-500 text-xs mt-1 shrink-0" />
                  <span className="text-[#5B6B78] text-sm leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Services() {
  const [openIndex, setOpenIndex] = useState(0); // first category open by default

  const toggle = (i) => setOpenIndex((prev) => (prev === i ? -1 : i));

  return (
    <section className="pt-32 pb-24 px-5">
      <div className="max-w-4xl mx-auto">

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={fadeUp} transition={{ duration: 0.6 }} className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest uppercase text-[#BD151B] mb-3">
            What we do
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-[#12283F] mb-5">
            Full Range of <span className="text-ocean-500">Services</span>
          </h1>
          <p className="text-[#5B6B78] max-w-xl mx-auto leading-relaxed">
            From custom software to growth marketing — everything you need under one roof.
            Tap a category to see the full breakdown.
          </p>
        </motion.div>

        <div className="flex flex-col gap-4">
          {serviceCategories.map((category, i) => (
            <motion.div key={category.title} initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}>
              <CategoryAccordion
                category={category}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <p className="text-[#5B6B78] mb-5">Not sure which service you need?</p>
          <Link to="/contact"><Button>Talk to our team →</Button></Link>
        </div>
      </div>
    </section>
  );
}