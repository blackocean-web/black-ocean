const express  = require("express");
const cors     = require("cors");
const dotenv   = require("dotenv");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Routes
app.use("/api/contacts",  require("./routes/contactRoutes"));
app.use("/api/projects",  require("./routes/projectRoutes"));
app.use("/api/blogs",     require("./routes/blogRoutes"));

// Health check
app.get("/api", (req, res) => res.json({ message: "Black Ocean API is running 🌊" }));

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));