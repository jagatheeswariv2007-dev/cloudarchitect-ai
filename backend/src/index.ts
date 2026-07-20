import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import healthRouter from "./routes/health";
import architectureRouter from "./routes/architecture";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(
  cors({
    origin: FRONTEND_URL,
  })
);
app.use(express.json());

app.use("/api", healthRouter);
app.use("/api/architecture", architectureRouter);

app.get("/", (_req, res) => {
  res.json({
    message: "CloudArchitect AI API",
    healthCheck: "/api/health",
    generateArchitecture: "/api/architecture/generate",
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
