// server/seed.js
const mongoose = require("mongoose");
require("dotenv").config();
const Project = require("./models/Project");
const Blog    = require("./models/Blog");

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Project.insertMany([
    { title: "FinPulse",  category: "Fintech",    desc: "Trading dashboard", tech: ["React","Java"] },
    { title: "MediTrack", category: "Healthtech", desc: "Clinic app",        tech: ["React Native"] },
  ]);
  await Blog.insertMany([
    { title: "Why we chose Java 21", tag: "Engineering", excerpt: "Our reasoning...", readTime: "5 min" },
  ]);
  console.log("✅ Seeded!");
  process.exit();
});