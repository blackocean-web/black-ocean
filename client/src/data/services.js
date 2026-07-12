import { FaReact, FaJava, FaCloud, FaRobot, FaMobileAlt, FaShieldAlt } from "react-icons/fa";

export const services = [
  {
    icon: FaReact,
    color: "#61DAFB",
    title: "React JS Development",
    desc: "Fast, scalable frontends using React 19, Next.js, and modern state management.",
    tech: ["React", "Next.js", "Redux"],
  },
  {
    icon: FaJava,
    color: "#F89820",
    title: "Java Backend Engineering",
    desc: "Robust APIs and microservices with Spring Boot, built for enterprise scale.",
    tech: ["Java 21", "Spring Boot", "Kafka"],
  },
  {
    icon: FaCloud,
    color: "#4A9EFF",
    title: "Cloud & DevOps",
    desc: "CI/CD pipelines, containerisation, and auto-scaling on AWS, GCP, or Azure.",
    tech: ["AWS", "Docker", "Kubernetes"],
  },
  {
    icon: FaRobot,
    color: "#9B59F6",
    title: "AI Integration",
    desc: "Embed LLMs, computer vision, and ML pipelines directly into your product.",
    tech: ["Python", "OpenAI", "LangChain"],
  },
  {
    icon: FaMobileAlt,
    color: "#00C2FF",
    title: "Mobile Development",
    desc: "Cross-platform apps with a native feel on iOS and Android.",
    tech: ["React Native", "Expo", "Firebase"],
  },
  {
    icon: FaShieldAlt,
    color: "#FF6B5A",
    title: "Cybersecurity",
    desc: "Pen testing, security audits, and zero-trust architecture for your systems.",
    tech: ["OWASP", "OAuth2", "SIEM"],
  },
];