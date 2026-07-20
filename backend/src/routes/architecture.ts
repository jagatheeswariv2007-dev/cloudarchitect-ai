import { Router, Request, Response } from "express";
import { generateArchitecture, RateLimitError } from "../services/geminiService";

const router = Router();

/**
 * POST /api/architecture/generate
 * 
 * Accepts a natural language prompt describing application requirements
 * and returns a structured AWS architecture recommendation.
 * 
 * Request body:
 * {
 *   "prompt": "I want to build an e-commerce app..."
 * }
 * 
 * Response:
 * {
 *   "architecture": {
 *     "services": [...],
 *     "connections": [...]
 *   },
 *   "summary": "...",
 *   "notes": [...]
 * }
 */
router.post("/generate", async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;

    // Validate prompt
    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      res.status(400).json({
        error: "Invalid request",
        message: "A non-empty prompt string is required",
      });
      return;
    }

    // Generate architecture using Gemini
    const architecture = await generateArchitecture(prompt.trim());

    // Return the structured response
    res.json(architecture);
  } catch (error) {
    console.error("Architecture generation error:", error);

    // Handle rate-limit / quota exhaustion (HTTP 429)
    if (error instanceof RateLimitError) {
      res.status(429).json({
        error: "Rate limit exceeded",
        message: "AI generation is temporarily unavailable due to API quota limits. Showing a sample architecture instead.",
      });
      return;
    }

    // Handle specific error types
    if (error instanceof Error) {
      if (error.message === "GEMINI_API_KEY is not configured") {
        res.status(503).json({
          error: "Service unavailable",
          message: "Gemini API key is not configured. Please set GEMINI_API_KEY in backend/.env",
        });
        return;
      }

      if (error.message === "Invalid JSON response from Gemini") {
        res.status(502).json({
          error: "Bad gateway",
          message: "Received invalid response from AI service",
        });
        return;
      }

      if (error.message === "Invalid architecture response structure") {
        res.status(502).json({
          error: "Bad gateway",
          message: "AI response did not match expected structure",
        });
        return;
      }
    }

    // Generic error
    res.status(500).json({
      error: "Internal server error",
      message: "Failed to generate architecture",
    });
  }
});

export default router;
