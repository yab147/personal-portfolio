import { Badge } from "@/components/ui/Badge";

export interface AvailabilityBadgeProps {
  label: string;
}

export function AvailabilityBadge({ label }: AvailabilityBadgeProps) {
  return (
    <Badge tone="neutral" className="mb-6">
      <span className="h-2 w-2 rounded-full bg-[var(--status-emerald)]" aria-hidden="true" />
      <span>{label}</span>
    </Badge>
  );
}
