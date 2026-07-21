const mongoose = require("mongoose");

const BlogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please add a blog title"],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    content: {
      type: String,
      required: [true, "Please add the blog content body"],
    },
    author: {
      type: String,
      default: "Admin",
    },
    tags: [String],
    imageUrl: {
      type: String,
      default: "https://placeholder.com",
    },
    published: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Middleware to automatically turn "My First Blog" into "my-first-blog" before saving
BlogSchema.pre("save", function (next) {
  if (this.isModified("title")) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  }
  next();
});

module.exports = mongoose.model("Blog", BlogSchema);
