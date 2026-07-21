const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please add a project title"],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please add a project description"],
    },
    technologies: {
      type: [String], // Array of strings (e.g., ["React", "Node.js", "MongoDB"])
      required: [true, "Please add at least one technology"],
    },
    imageUrl: {
      type: String,
      default: "https://placeholder.com",
    },
    liveLink: {
      type: String,
      trim: true,
    },
    githubLink: {
      type: String,
      trim: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", ProjectSchema);
