import { FiMoon, FiSun } from "react-icons/fi";
import type { ThemeMode } from "@/types";

export interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      title="Toggle color theme"
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
    >
      {theme === "light" ? <FiMoon size={17} /> : <FiSun size={17} />}
    </button>
  );
}
