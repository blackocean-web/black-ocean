import { FaCode, FaGlobe, FaMobileAlt, FaHashtag, FaSearch, FaGoogle } from "react-icons/fa";
import customSoftwareImg from "../assets/images/custom-software.jpg";
import webDevImg from "../assets/images/web-development.jpg";
import mobileAppsImg from "../assets/images/mobile-apps.jpg";
import socialMediaImg from "../assets/images/social-media-marketing.jpg";
import seoImg from "../assets/images/seo-services.jpg";
import googleAdsImg from "../assets/images/google-ads.jpg";

export const serviceCategories = [
  {
    slug: "custom-software",
    title: "Custom Software",
    badge: "Development",
    color: "#BD151B",
    icon: FaCode,
    image: customSoftwareImg,
    desc: "Tailored business software built around how your team actually works.",
    items: ["Enterprise software", "SaaS platforms", "Internal tools & dashboards", "System integrations"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    badge: "Development",
    color: "#0284c7",
    icon: FaGlobe,
    image: webDevImg,
    desc: "Modern, responsive websites that load fast and convert visitors.",
    items: ["Marketing websites", "E-commerce", "Web applications", "CMS integration"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    badge: "Development",
    color: "#0891b2",
    icon: FaMobileAlt,
    image: mobileAppsImg,
    desc: "Native-feel Android & iOS apps from a single codebase.",
    items: ["iOS & Android apps", "Cross-platform builds", "App Store deployment", "Push notifications"],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    badge: "Marketing",
    color: "#db2777",
    icon: FaHashtag,
    image: socialMediaImg,
    desc: "Grow real engagement across Instagram, Facebook & LinkedIn.",
    items: ["Content strategy", "Community management", "Paid social", "Influencer outreach"],
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    badge: "Marketing",
    color: "#d97706",
    icon: FaSearch,
    image: seoImg,
    desc: "Rank higher on Google with technical SEO and content strategy.",
    items: ["Technical SEO audits", "Keyword strategy", "Content optimisation", "Link building"],
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    badge: "Marketing",
    color: "#ea580c",
    icon: FaGoogle,
    image: googleAdsImg,
    desc: "Performance-driven PPC campaigns that lower your cost per lead.",
    items: ["Campaign strategy", "Ad copy & testing", "Conversion tracking", "Budget optimisation"],
  },
];