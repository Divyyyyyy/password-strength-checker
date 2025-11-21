import express from "express";
import cors from "cors";
import { analyzePassword, attackCatalog } from "./passwordAnalysis.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    name: "Cyber Password Lab API",
    status: "online",
    routes: ["/api/analyze (POST)", "/api/attacks (GET)"],
  });
});

app.post("/api/analyze", (req, res) => {
  const { password = "" } = req.body || {};
  const analysis = analyzePassword(password);
  res.json({
    passwordLength: password.length,
    ...analysis,
  });
});

app.get("/api/attacks", (_req, res) => {
  res.json(attackCatalog);
});

app.use((err, _req, res, _next) => {
  console.error("Server error:", err);
  res.status(500).json({ message: "Unexpected server error." });
});

app.listen(PORT, () => {
  console.log(`Cyber Password Lab API running on http://localhost:${PORT}`);
});

