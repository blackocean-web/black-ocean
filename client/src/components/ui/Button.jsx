export default function Button({ children, variant = "primary", onClick, type = "button" }) {
  const base = "px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer";
  const variants = {
    primary: "bg-ocean-500 text-white hover:bg-ocean-600 hover:shadow-lg hover:shadow-ocean-500/20 hover:-translate-y-0.5",
    outline: "border border-ocean-500/60 text-ocean-500 hover:bg-ocean-500/10",
    ghost:   "text-slate-400 hover:text-white hover:bg-white/5",
  };
  return (
    <button type={type} onClick={onClick} className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  );
}