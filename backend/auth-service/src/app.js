const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Health check route
app.get("/auth/health", (req, res) => {
  res.status(200).json({
    service: "auth-service",
    status: "UP"
  });
});

module.exports = app;
