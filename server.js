require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const fs = require("fs");

const connectDB = require("./src/config/db");

// ✅ ROUTES
const authRoutes = require("./src/routes/auth.routes");
const blogRoutes = require("./src/routes/blog.routes");
const heroRoutes = require("./src/routes/hero.routes");
const bookingRoutes = require("./src/routes/booking.routes");
const clientRoutes = require("./src/routes/client.routes"); // 🔥 ADD THIS
const testimonialRoutes = require("./src/routes/testimonial.routes");
const adminRoutes = require("./src/routes/admin.routes");
const vacancyRoutes = require("./src/routes/vacancy.routes");
const careerRoutes = require("./src/routes/career.routes");
const aboutRoutes = require("./src/routes/About.routes"); 
const contactRoutes = require("./src/routes/contact.routes");



const errorHandler = require("./src/middleware/error.middleware");

const app = express();

// ==============================
// 📁 UPLOADS FOLDER SETUP
// ==============================
const uploadsDir = path.join(__dirname, "uploads");
const blogsDir = path.join(uploadsDir, "blogs");

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(blogsDir)) {
  fs.mkdirSync(blogsDir, { recursive: true });
}

// ==============================
// 🔧 MIDDLEWARE
// ==============================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use(
  cors({
    origin: [
      "http://localhost:5173", // admin
      "http://localhost:3000",
      "http://localhost:8080",
      "http://localhost:8081", // ✅ BLOG WEBSITE (THIS WAS MISSING)
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);


// ==============================
// 📂 STATIC FILES
// ==============================
app.use("/uploads", express.static(uploadsDir));

// ==============================
// 🧪 TEST ROUTES
// ==============================
app.get("/", (req, res) => {
  res.send("✅ Backend is running...");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
    timestamp: new Date(),
  });
});

// ==============================
// 🚀 API ROUTES
// ==============================
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/hero", heroRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/client", clientRoutes); // 🔥 MAIN FIX
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/vacancies", vacancyRoutes);
app.use("/api/career", careerRoutes);
app.use("/api/about", aboutRoutes); 
app.use("/api/contacts", contactRoutes);



// ==============================
// ❌ ERROR HANDLER
// ==============================
app.use(errorHandler);

// ==============================
// 🔥 SERVER START
// ==============================
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`📁 Uploads directory: ${uploadsDir}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection failed:", err);
    process.exit(1);
  });
