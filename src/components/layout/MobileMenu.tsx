import type { NavItem } from "@/types";
import { cn } from "@/utils/cn";

export interface MobileMenuProps {
  items: NavItem[];
  activeId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ items, activeId, isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <nav
      id="mobile-navigation"
      aria-label="Mobile navigation"
      className="fixed inset-x-4 top-20 z-40 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 shadow-2xl md:hidden"
    >
      <ul className="flex flex-col gap-1">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={onClose}
                className={cn(
                  "block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
