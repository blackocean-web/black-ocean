const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title:    { type: String, required: true },
    category: { type: String, required: true },
    desc:     { type: String, required: true },
    tech:     [{ type: String }],
    link:     { type: String, default: "" },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);