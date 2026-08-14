import "dotenv/config";
import express from "express";
import cors from "cors";
import multer from "multer";

// Import DB connection to initialize it
import "./config/db.js";

// Import all modular routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import parkSafariRoutes from "./routes/parkSafariRoutes.js";
import parkClimateRoutes from "./routes/parkClimateRoutes.js";
import favouriteParkRoutes from "./routes/favouriteParkRoutes.js";
import parkFacilitiesRoutes from "./routes/parkFacilitiesRoutes.js";

import animalRoutes from "./routes/animalRoutes.js";
import parkAnimalRoutes from "./routes/parkAnimalRoutes.js";
import animalImageRoutes from "./routes/animalImageRoutes.js";
import animalRecognitionRoutes from "./routes/animalRecognitionRoutes.js";
import recognitionResultRoutes from "./routes/recognitionResultRoutes.js";

import chatRoutes from "./routes/chatRoutes.js";
import parkRoutes from "./routes/parkRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Base route for sanity check
app.get("/", (req, res) => {
  res.json({ message: "WildSense AI Portal Backend is running successfully" });
});

// Register all modular routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

app.use("/api/park", parkRoutes);
app.use("/api/park-safari", parkSafariRoutes);
app.use("/api/park-climate", parkClimateRoutes);
app.use("/api/park-favourite", favouriteParkRoutes);
app.use("/api/park-facilities", parkFacilitiesRoutes);

app.use("/api/animals", animalRoutes);
app.use("/api/park-animals", parkAnimalRoutes);
app.use("/api/animal-images", animalImageRoutes);
app.use("/api/animal-recognitions", animalRecognitionRoutes);
app.use("/api/recognition-results", recognitionResultRoutes);

app.use("/api/chat", chatRoutes);
app.use("/api/parks", parkRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found." });
});

// Multer file upload error handler
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ success: false, message: 'File quá lớn. Giới hạn là 10MB.' });
    }
    return res.status(400).json({ success: false, message: `Lỗi upload file: ${err.message}` });
  }
  if (err.message && err.message.includes('Chỉ hỗ trợ file ảnh')) {
    return res.status(400).json({ success: false, message: err.message });
  }
  next(err);
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("❌ Error Logs:", err);
  res.status(500).json({ message: err.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 WildSense API Server is running on http://localhost:${PORT}`);
});
