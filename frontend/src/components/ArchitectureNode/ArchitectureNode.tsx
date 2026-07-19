import type { CSSProperties } from "react";
import type { DiagramNode } from "../../types/architecture";
import "./ArchitectureNode.css";

interface ArchitectureNodeProps {
  node: DiagramNode;
  isPreview?: boolean;
  isHighlighted?: boolean;
}

export function ArchitectureNode({
  node,
  isPreview = false,
  isHighlighted = false,
}: ArchitectureNodeProps) {
  return (
    <article
      className={[
        "architecture-node",
        isPreview ? "architecture-node--preview" : "",
        isHighlighted ? "architecture-node--highlighted" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        {
          gridRow: node.row + 1,
          gridColumn: node.column + 1,
          "--node-accent": node.accent,
        } as CSSProperties
      }
    >
      <span className="architecture-node__icon" aria-hidden="true">
        {node.label.slice(0, 2).toUpperCase()}
      </span>
      <div className="architecture-node__content">
        <h3 className="architecture-node__label">{node.label}</h3>
        <p className="architecture-node__service">{node.service}</p>
        <p className="architecture-node__role">{node.role}</p>
      </div>
    </article>
  );
}
