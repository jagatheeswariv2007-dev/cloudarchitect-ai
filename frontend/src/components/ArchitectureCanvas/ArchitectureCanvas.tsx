import type { MockArchitecture, DiagramNode } from "../../types/architecture";
import { ArchitectureNode } from "../ArchitectureNode/ArchitectureNode";
import "./ArchitectureCanvas.css";

interface ArchitectureCanvasProps {
  architecture: MockArchitecture;
  isPreview: boolean;
  isGenerated: boolean;
}

const NODE_WIDTH = 13;
const NODE_HEIGHT = 12;
const PADDING_Y = 8;

/**
 * Dynamically computes node positions based on row/column from the data.
 * Falls back to a simple grid layout if row/column aren't set.
 */
function computeNodeLayout(
  nodes: DiagramNode[],
): Record<string, { x: number; y: number; width: number; height: number }> {
  const layout: Record<string, { x: number; y: number; width: number; height: number }> = {};

  if (nodes.length === 0) return layout;

  // Find the grid bounds
  const maxRow = Math.max(...nodes.map((n) => n.row ?? 0));
  const maxCol = Math.max(...nodes.map((n) => n.column ?? 0));
  const cols = maxCol + 1;

  // Calculate usable area (leaving space at top and bottom)
  const startY = PADDING_Y + NODE_HEIGHT / 2;
  const endY = 100 - PADDING_Y - NODE_HEIGHT / 2;
  const usableHeight = endY - startY;

  // Calculate column positions (evenly distributed across width)
  const colWidth = 100 / cols;

  for (const node of nodes) {
    const row = node.row ?? 0;
    const col = node.column ?? 0;

    // Y position: distribute rows evenly in usable area
    const y = maxRow > 0
      ? startY + (row / maxRow) * usableHeight
      : 50 - NODE_HEIGHT / 2;

    // X position: center in column
    const x = colWidth * col + colWidth / 2;

    layout[node.id] = {
      x,
      y,
      width: NODE_WIDTH,
      height: NODE_HEIGHT,
    };
  }

  return layout;
}

function getAnchor(
  layout: Record<string, { x: number; y: number; width: number; height: number }>,
  nodeId: string,
  side: "top" | "bottom" | "left" | "right",
): { x: number; y: number } | null {
  const nodeLayout = layout[nodeId];
  if (!nodeLayout) return null;

  const centerY = nodeLayout.y + nodeLayout.height / 2;

  switch (side) {
    case "top":
      return { x: nodeLayout.x, y: nodeLayout.y };
    case "bottom":
      return { x: nodeLayout.x, y: nodeLayout.y + nodeLayout.height };
    case "left":
      return { x: nodeLayout.x - nodeLayout.width / 2, y: centerY };
    case "right":
      return { x: nodeLayout.x + nodeLayout.width / 2, y: centerY };
  }
}

function generateConnectionPath(
  layout: Record<string, { x: number; y: number; width: number; height: number }>,
  from: string,
  to: string,
): string | null {
  const start = getAnchor(layout, from, "bottom");
  const end = getAnchor(layout, to, "top");

  // If either endpoint is missing, skip this connection
  if (!start || !end) return null;

  // Calculate horizontal offset for curved connections
  const dx = end.x - start.x;
  const dy = end.y - start.y;

  // Use a bezier curve with control points that create a nice arc
  if (Math.abs(dx) < 1) {
    // Vertical connection - straight line
    return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
  }

  // Curved connection with appropriate control points
  const cpOffset = Math.min(Math.abs(dx) * 0.5, 20);
  const cp1x = start.x + (dx > 0 ? cpOffset : -cpOffset);
  const cp1y = start.y + dy * 0.3;
  const cp2x = end.x - (dx > 0 ? cpOffset : -cpOffset);
  const cp2y = end.y - dy * 0.3;

  return `M ${start.x} ${start.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${end.x} ${end.y}`;
}

export function ArchitectureCanvas({
  architecture,
  isPreview,
  isGenerated,
}: ArchitectureCanvasProps) {
  // Dynamically compute layout based on current nodes
  const nodeLayout = computeNodeLayout(architecture.nodes);

  // Generate connection paths dynamically
  // Note: connection IDs are already normalized in App.tsx
  const connectionPaths = architecture.connections
    .map((connection) => generateConnectionPath(nodeLayout, connection.from, connection.to))
    .filter((path): path is string => path !== null);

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
