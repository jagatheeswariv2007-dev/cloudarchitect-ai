import { GoogleGenerativeAI } from "@google/generative-ai";

// Types for the structured response
export interface ArchitectureService {
  name: string;
  category: string;
  reason: string;
}

export interface ArchitectureConnection {
  from: string;
  to: string;
}

export interface ArchitectureResponse {
  architecture: {
    services: ArchitectureService[];
    connections: ArchitectureConnection[];
  };
  summary: string;
  notes: string[];
}

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const MODEL_NAME = "gemini-2.0-flash";

const SYSTEM_PROMPT = `You are an expert AWS cloud architect. Given a user's application requirements, generate an optimal AWS architecture.

Return ONLY valid JSON with this exact structure:
{
  "architecture": {
    "services": [
      {
        "name": "ServiceName",
        "category": "Category",
        "reason": "Brief explanation of why this service is recommended"
      }
    ],
    "connections": [
      {
        "from": "ServiceName",
        "to": "ServiceName"
      }
    ]
  },
  "summary": "Brief summary of the architecture",
  "notes": ["Important note 1", "Important note 2"]
}

Rules:
- Use real AWS service names (EC2, S3, RDS, Lambda, DynamoDB, CloudFront, VPC, etc.)
- Create meaningful connections that represent data flow
- Provide 3-6 services based on complexity
- Include practical notes about scalability, security, or cost
- Return ONLY the JSON object, no markdown or additional text`;

export async function generateArchitecture(
  prompt: string
): Promise<ArchitectureResponse> {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_gemini_api_key_here") {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const model = genAI.getGenerativeModel({
    model: MODEL_NAME,
    systemInstruction: SYSTEM_PROMPT,
  });

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  // Clean the response - remove markdown code blocks if present
  let cleanedText = text.trim();
  if (cleanedText.startsWith("```json")) {
    cleanedText = cleanedText.slice(7);
  }
  if (cleanedText.startsWith("```")) {
    cleanedText = cleanedText.slice(3);
  }
  if (cleanedText.endsWith("```")) {
    cleanedText = cleanedText.slice(0, -3);
  }
  cleanedText = cleanedText.trim();

  // Parse the JSON response
  let parsed: ArchitectureResponse;
  try {
    parsed = JSON.parse(cleanedText);
  } catch {
    throw new Error("Invalid JSON response from Gemini");
  }

  // Validate the response structure
  if (
    !parsed.architecture ||
    !parsed.architecture.services ||
    !Array.isArray(parsed.architecture.services) ||
    !parsed.architecture.connections ||
    !Array.isArray(parsed.architecture.connections)
  ) {
    throw new Error("Invalid architecture response structure");
  }

  return parsed;
}
