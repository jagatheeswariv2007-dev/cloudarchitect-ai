import type { MockArchitecture } from "../../types/architecture";
import { ArchitectureNode } from "../ArchitectureNode/ArchitectureNode";
import "./ArchitectureCanvas.css";

interface ArchitectureCanvasProps {
  architecture: MockArchitecture;
  isPreview: boolean;
  isGenerated: boolean;
}

const NODE_LAYOUT: Record<
  string,
  { x: number; y: number; width: number; height: number }
> = {
  user: { x: 50, y: 8, width: 13, height: 12 },
  cloudfront: { x: 50, y: 28, width: 13, height: 12 },
  ec2: { x: 50, y: 48, width: 13, height: 12 },
  rds: { x: 22, y: 72, width: 13, height: 12 },
  s3: { x: 78, y: 72, width: 13, height: 12 },
};

function getAnchor(
  nodeId: string,
  side: "top" | "bottom" | "left" | "right",
): { x: number; y: number } {
  const layout = NODE_LAYOUT[nodeId];
  const centerX = layout.x;
  const centerY = layout.y + layout.height / 2;

  switch (side) {
    case "top":
      return { x: centerX, y: layout.y };
    case "bottom":
      return { x: centerX, y: layout.y + layout.height };
    case "left":
      return { x: layout.x - layout.width / 2, y: centerY };
    case "right":
      return { x: layout.x + layout.width / 2, y: centerY };
  }
}

export function ArchitectureCanvas({
  architecture,
  isPreview,
  isGenerated,
}: ArchitectureCanvasProps) {
  const connectionPaths = architecture.connections.map((connection) => {
    if (connection.from === "ec2" && connection.to === "rds") {
      const start = getAnchor("ec2", "bottom");
      const end = getAnchor("rds", "top");
      return `M ${start.x} ${start.y} C ${start.x - 8} ${start.y + 8}, ${end.x + 8} ${end.y - 8}, ${end.x} ${end.y}`;
    }

    if (connection.from === "ec2" && connection.to === "s3") {
      const start = getAnchor("ec2", "bottom");
      const end = getAnchor("s3", "top");
      return `M ${start.x} ${start.y} C ${start.x + 8} ${start.y + 8}, ${end.x - 8} ${end.y - 8}, ${end.x} ${end.y}`;
    }

    const start = getAnchor(connection.from, "bottom");
    const end = getAnchor(connection.to, "top");
    return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
  });

  return (
    <section className="architecture-canvas">
      <div className="architecture-canvas__header">
        <div>
          <h2 className="architecture-canvas__title">Architecture Canvas</h2>
          <p className="architecture-canvas__subtitle">
            Visual map of recommended AWS components and data flow
          </p>
        </div>
        <span
          className={`architecture-canvas__status${
            isGenerated ? " architecture-canvas__status--generated" : ""
          }`}
        >
          {isGenerated ? "Generated architecture" : "Sample preview"}
        </span>
      </div>

      {!isGenerated && (
        <div className="architecture-canvas__empty-banner">
          <strong>How it works:</strong> Review the sample diagram below, describe your
          application above, then click <em>Generate AWS Architecture</em> to load a
          tailored recommendation.
        </div>
      )}

      <div className="architecture-canvas__workspace">
        <svg
          className="architecture-canvas__connections"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {connectionPaths.map((path, index) => (
            <path
              key={`${architecture.connections[index]?.from}-${architecture.connections[index]?.to}`}
              d={path}
              className="architecture-canvas__connection"
            />
          ))}
        </svg>

        <div className="architecture-canvas__grid">
          {architecture.nodes.map((node) => (
            <ArchitectureNode
              key={node.id}
              node={node}
              isPreview={isPreview && !isGenerated}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
