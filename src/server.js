require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 3009;
const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userRoutes");
const errorHandler = require("../src/middleware/errorHandler");
app.use(express.json());
// Routes
app.use("/api/user-post", postRoutes);
app.use("/api/user", userRoutes);
// 404 for unknown routes
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Centralized error handler
app.use(errorHandler);
// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB Atlas");
    app.listen(port, () => {
      console.log(`Server started on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
  });
