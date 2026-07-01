const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

dotenv.config({ quiet: true });

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  console.log("HOME ROUTE OPENED");
  res.send("Backend server is running");
});

// Log every request
app.use((req, res, next) => {
  console.log("REQUEST RECEIVED");
  console.log("Method:", req.method);
  console.log("URL:", req.originalUrl);
  console.log("Body:", req.body);
  next();
});

app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
  } catch (error) {
    console.warn("MongoDB unavailable:", error.message);
    console.warn("Using local JSON storage until MongoDB is running.");
  }

  app.listen(PORT, () => {
    console.log("..........");
    console.log(`Server running on port ${PORT}`);
    console.log(`Open: http://localhost:${PORT}`);
    console.log(`Students API: http://localhost:${PORT}/api/students`);
    console.log(".........");
  });
};

startServer();