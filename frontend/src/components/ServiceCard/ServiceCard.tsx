import type { SidebarService } from "../../types/architecture";
import "./ServiceCard.css";

interface ServiceCardProps {
  service: SidebarService;
  isSelected: boolean;
  onSelect: (id: SidebarService["id"]) => void;
}

export function ServiceCard({ service, isSelected, onSelect }: ServiceCardProps) {
  return (
    <button
      type="button"
      className={`service-card${isSelected ? " service-card--selected" : ""}`}
      onClick={() => onSelect(service.id)}
      aria-pressed={isSelected}
    >
      <span
        className="service-card__icon"
        style={{ backgroundColor: `${service.accent}22`, color: service.accent }}
        aria-hidden="true"
      >
        {service.name.slice(0, 2)}
      </span>
      <span className="service-card__content">
        <span className="service-card__name">
          {service.name} — {service.shortName}
        </span>
        <span className="service-card__description">{service.description}</span>
      </span>
    </button>
  );
}
