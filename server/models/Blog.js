const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title:    { type: String, required: true },
    tag:      { type: String, required: true },
    excerpt:  { type: String, required: true },
    content:  { type: String, default: "" },
    readTime: { type: String, default: "5 min" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);