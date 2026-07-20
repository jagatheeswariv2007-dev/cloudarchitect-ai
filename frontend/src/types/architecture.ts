export type AwsServiceId =
  | "ec2"
  | "s3"
  | "rds"
  | "dynamodb"
  | "lambda"
  | "vpc"
  | "cloudfront";

// Gemini API response types
export interface GeminiService {
  name: string;
  category: string;
  reason: string;
}

export interface GeminiConnection {
  from: string;
  to: string;
}

export interface GeminiArchitecture {
  services: GeminiService[];
  connections: GeminiConnection[];
}

export interface GeminiResponse {
  architecture: GeminiArchitecture;
  summary: string;
  notes: string[];
}

// API request type
export interface GenerateArchitectureRequest {
  prompt: string;
}

export interface SidebarService {
  id: AwsServiceId;
  name: string;
  shortName: string;
  description: string;
  accent: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  service: string;
  role: string;
  accent: string;
  row: number;
  column: number;
}

export interface DiagramConnection {
  from: string;
  to: string;
}

export interface CostLineItem {
  service: string;
  amount: number;
}

export interface MockArchitecture {
  nodes: DiagramNode[];
  connections: DiagramConnection[];
  recommendedServices: string[];
  costBreakdown: CostLineItem[];
  totalCost: number;
  notes: string[];
}
