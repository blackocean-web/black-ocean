import {
  FaCode, FaGlobe, FaMobileAlt, FaHashtag,
  FaSearch, FaGoogle, FaCloud, FaTools,
} from "react-icons/fa";

// Used on the homepage "Our Software Development Services" preview grid.
// Keep this to ~8 items — full catalogue lives on the /services page.
export const services = [
  {
    title: "Custom Software",
    desc: "Tailored business software built around how your team actually works.",
    icon: FaCode,
    color: "#00b9ed",
    tech: ["Java", "Spring Boot", "React"],
  },
  {
    title: "Web Development",
    desc: "Modern, responsive websites that load fast and convert visitors.",
    icon: FaGlobe,
    color: "#38bdf8",
    tech: ["React", "Next.js", "Tailwind"],
  },
  {
    title: "Mobile Apps",
    desc: "Native-feel Android & iOS apps from a single codebase.",
    icon: FaMobileAlt,
    color: "#22d3ee",
    tech: ["React Native", "Kotlin", "Swift"],
  },
  {
    title: "Social Media Marketing",
    desc: "Grow real engagement across Instagram, Facebook & LinkedIn.",
    icon: FaHashtag,
    color: "#f472b6",
    tech: ["Instagram", "Facebook", "LinkedIn"],
  },
  {
    title: "SEO Services",
    desc: "Rank higher on Google with technical SEO and content strategy.",
    icon: FaSearch,
    color: "#facc15",
    tech: ["Technical SEO", "Content", "Backlinks"],
  },
  {
    title: "Google Ads",
    desc: "Performance-driven PPC campaigns that lower your cost per lead.",
    icon: FaGoogle,
    color: "#fb923c",
    tech: ["PPC", "Analytics", "Conversion"],
  },
  {
    title: "Cloud Hosting",
    desc: "Secure, scalable deployment on AWS, Azure, or Google Cloud.",
    icon: FaCloud,
    color: "#34d399",
    tech: ["AWS", "Azure", "GCP"],
  },
  {
    title: "Maintenance & Support",
    desc: "Ongoing monitoring, updates, and support after launch.",
    icon: FaTools,
    color: "#a78bfa",
    tech: ["Monitoring", "Updates", "Support"],
  },
];