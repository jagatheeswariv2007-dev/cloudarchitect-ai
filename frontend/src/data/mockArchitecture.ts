import type { MockArchitecture } from "../types/architecture";

export const MOCK_ARCHITECTURE: MockArchitecture = {
  nodes: [
    {
      id: "user",
      label: "User",
      service: "Client",
      role: "End users access the application",
      accent: "#38bdf8",
      row: 0,
      column: 1,
    },
    {
      id: "cloudfront",
      label: "CloudFront",
      service: "CDN",
      role: "Global edge delivery and caching",
      accent: "#8c4fff",
      row: 1,
      column: 1,
    },
    {
      id: "ec2",
      label: "EC2",
      service: "Compute",
      role: "Application servers and business logic",
      accent: "#ff9900",
      row: 2,
      column: 1,
    },
    {
      id: "rds",
      label: "RDS",
      service: "Database",
      role: "Product catalog and user data",
      accent: "#3b48cc",
      row: 3,
      column: 0,
    },
    {
      id: "s3",
      label: "S3",
      service: "Storage",
      role: "Product images and static assets",
      accent: "#569a31",
      row: 3,
      column: 2,
    },
  ],
  connections: [
    { from: "user", to: "cloudfront" },
    { from: "cloudfront", to: "ec2" },
    { from: "ec2", to: "rds" },
    { from: "ec2", to: "s3" },
  ],
  recommendedServices: [
    "Amazon CloudFront for global content delivery",
    "Amazon EC2 for scalable application hosting",
    "Amazon RDS for relational product and user data",
    "Amazon S3 for durable object storage",
  ],
  costBreakdown: [
    { service: "EC2", amount: 25 },
    { service: "RDS", amount: 30 },
    { service: "S3", amount: 5 },
    { service: "CloudFront", amount: 10 },
  ],
  totalCost: 70,
  notes: [
    "Multi-tier architecture suitable for e-commerce workloads with moderate traffic.",
    "CloudFront reduces latency for static assets and improves global availability.",
    "RDS provides managed backups; consider Multi-AZ for production resilience.",
    "S3 lifecycle policies can optimize long-term storage costs.",
  ],
};

export const PROMPT_PLACEHOLDER =
  "I want to build an e-commerce application with user authentication, a product database, image storage, and high availability.";
