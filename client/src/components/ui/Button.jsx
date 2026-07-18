export default function Button({ children, variant = "primary", onClick, type = "button" }) {
  const base = "px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer border";
  const variants = {
    primary: "bg-transparent border-[#BD151B] text-[#BD151B] hover:bg-[#BD151B] hover:text-white hover:shadow-lg hover:shadow-[#BD151B]/20 hover:-translate-y-0.5",
    outline: "border-[#12283F]/20 text-[#12283F] hover:bg-[#12283F]/5 hover:border-[#12283F]/40",
    "outline-light": "border-white/40 text-white hover:bg-white/10 hover:border-white/60",
    ghost:   "border-transparent text-[#5B6B78] hover:text-[#12283F] hover:bg-[#12283F]/5",
  };
  return (
    <button type={type} onClick={onClick} className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  );
}