import { AWS_SERVICES } from "../../data/awsServices";
import type { AwsServiceId } from "../../types/architecture";
import { ServiceCard } from "../ServiceCard/ServiceCard";
import "./Sidebar.css";

interface SidebarProps {
  selectedService: AwsServiceId | null;
  onSelectService: (id: AwsServiceId) => void;
}

export function Sidebar({ selectedService, onSelectService }: SidebarProps) {
  return (
    <aside className="sidebar">
      <h2 className="sidebar__title">AWS Services</h2>
      <div className="sidebar__list">
        {AWS_SERVICES.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isSelected={selectedService === service.id}
            onSelect={onSelectService}
          />
        ))}
      </div>
    </aside>
  );
}
