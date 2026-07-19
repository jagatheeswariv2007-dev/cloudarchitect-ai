import type { CostLineItem } from "../../types/architecture";
import "./CostSummary.css";

interface CostSummaryProps {
  costBreakdown: CostLineItem[];
  totalCost: number;
  isGenerated: boolean;
}

export function CostSummary({
  costBreakdown,
  totalCost,
  isGenerated,
}: CostSummaryProps) {
  return (
    <div className="cost-summary">
      <div className="cost-summary__header">
        <h3 className="cost-summary__title">Estimated Monthly Cost</h3>
        <p className="cost-summary__disclaimer">
          Educational estimate — mock pricing only
        </p>
      </div>

      <ul className="cost-summary__list">
        {costBreakdown.map((item) => (
          <li key={item.service} className="cost-summary__item">
            <span>{item.service}</span>
            <span>${item.amount}/month</span>
          </li>
        ))}
      </ul>

      <div className="cost-summary__total">
        <span>Estimated Total</span>
        <span>${totalCost}/month</span>
      </div>

      {!isGenerated && (
        <p className="cost-summary__hint">
          Sample pricing shown. Generate an architecture to refresh insights from your
          prompt.
        </p>
      )}
    </div>
  );
}
