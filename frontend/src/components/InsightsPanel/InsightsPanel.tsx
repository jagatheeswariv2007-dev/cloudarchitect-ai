import type { MockArchitecture } from "../../types/architecture";
import { CostSummary } from "../CostSummary/CostSummary";
import "./InsightsPanel.css";

interface InsightsPanelProps {
  architecture: MockArchitecture;
  isGenerated: boolean;
}

export function InsightsPanel({ architecture, isGenerated }: InsightsPanelProps) {
  return (
    <aside className="insights-panel">
      <h2 className="insights-panel__title">Architecture Summary</h2>

      <section className="insights-panel__section">
        <h3 className="insights-panel__section-title">Recommended Services</h3>
        <ul className="insights-panel__list">
          {architecture.recommendedServices.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
      </section>

      <CostSummary
        costBreakdown={architecture.costBreakdown}
        totalCost={architecture.totalCost}
        isGenerated={isGenerated}
      />

      <section className="insights-panel__section">
        <h3 className="insights-panel__section-title">Architecture Notes</h3>
        <ul className="insights-panel__list insights-panel__list--notes">
          {architecture.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
