import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import policyRoutes from "./routes/policy.js";
import applicationRoutes from "./routes/Application.js"; 

dotenv.config();
const app = express();
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Connection Error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/policies", policyRoutes);
app.use("/api/applications", applicationRoutes);

// Test route
app.get("/", (req, res) => res.send("Backend running clean ✅"));

// Start server
app.listen(5000, () => console.log("Server running on 5000"));
