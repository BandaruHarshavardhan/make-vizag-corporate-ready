import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import apiRouter from "./routes/api.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Ensure DB connection is attempted before handling API requests (serverless-safe)
let dbInitPromise = null;
app.use(async (_req, _res, next) => {
  if (!dbInitPromise) {
    dbInitPromise = connectDB();
  }
  await dbInitPromise;
  next();
});

// API routes
app.use("/api", apiRouter);

// Serve built React client in local/standard Node production
const candidateDistPaths = [
  path.resolve(__dirname, "../client/dist"),
  path.resolve(process.cwd(), "client/dist")
];
const clientDistPath = candidateDistPaths.find((p) => fs.existsSync(path.join(p, "index.html")));
if (clientDistPath) {
  app.use(express.static(clientDistPath));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(clientDistPath, "index.html"));
  });
}

// Error handler
app.use((err, _req, res, _next) => {
  console.error("[MVCR API Error]", err);
  res.status(500).json({ error: "Internal server error" });
});

if (!process.env.VERCEL) {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`[MVCR] Express server running on http://localhost:${PORT}`);
    });
  });
}

export default app;
