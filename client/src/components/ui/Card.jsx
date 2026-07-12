export default function Card({ children, className = "" }) {
  return (
    <div className={`bg-[#0a1628] border border-[#1e3a5f]/40 rounded-2xl p-7 
      hover:border-ocean-500/50 hover:-translate-y-1 transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}