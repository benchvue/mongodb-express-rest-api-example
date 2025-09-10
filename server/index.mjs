import express from "express";
import cors from "cors";
import "./loadEnvironment.mjs";
import "express-async-errors";
import posts from "./routes/posts.mjs";

const PORT = process.env.PORT || 5050;
const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // For now, allow all origins. Tighten if needed.

// Routes: support both /posts and /api/posts
app.use("/posts", posts);
app.use("/api/posts", posts);

// Health check for Kubernetes
app.get("/health", (_req, res) => res.status(200).send("ok"));

// Optional root route for sanity checks
app.get("/", (_req, res) => {
  res.send("MongoDB Express REST API server is running");
});

// Global error handling
app.use((err, _req, res, _next) => {
  console.error("Unexpected error:", err);
  res.status(500).send("Uh oh! An unexpected error occurred.");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
