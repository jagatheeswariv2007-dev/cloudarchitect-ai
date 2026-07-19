import type { SidebarService } from "../types/architecture";

export const AWS_SERVICES: SidebarService[] = [
  {
    id: "ec2",
    name: "EC2",
    shortName: "Compute",
    description: "Scalable virtual servers for application hosting",
    accent: "#ff9900",
  },
  {
    id: "s3",
    name: "S3",
    shortName: "Object Storage",
    description: "Durable storage for images, assets, and backups",
    accent: "#569a31",
  },
  {
    id: "rds",
    name: "RDS",
    shortName: "Relational Database",
    description: "Managed SQL databases with high availability",
    accent: "#3b48cc",
  },
  {
    id: "dynamodb",
    name: "DynamoDB",
    shortName: "NoSQL Database",
    description: "Serverless key-value and document database",
    accent: "#4053d6",
  },
  {
    id: "lambda",
    name: "Lambda",
    shortName: "Serverless Compute",
    description: "Event-driven functions without managing servers",
    accent: "#ff9900",
  },
  {
    id: "vpc",
    name: "VPC",
    shortName: "Networking",
    description: "Isolated cloud network for secure resources",
    accent: "#7b68ee",
  },
  {
    id: "cloudfront",
    name: "CloudFront",
    shortName: "CDN",
    description: "Global content delivery and edge caching",
    accent: "#8c4fff",
  },
];
