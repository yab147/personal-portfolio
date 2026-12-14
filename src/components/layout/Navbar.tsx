import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Container } from "@/components/layout/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NAV_ITEMS } from "@/config/site";
import { PROFILE_DATA } from "@/data/profile";
import type { ThemeMode } from "@/types";
import { cn } from "@/utils/cn";

export interface NavbarProps {
  activeId: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ activeId, theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 py-3.5">
        <Container className="flex items-center justify-between gap-3">
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-header)] px-4 py-2 text-base font-bold tracking-tight text-[var(--text-primary)] backdrop-blur-md transition-colors hover:border-[var(--border-hover)]"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
            <span>
              {PROFILE_DATA.brandPrefix}
              <span className="text-[var(--accent-primary)]">{PROFILE_DATA.brandSuffix}</span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-header)] p-1.5 backdrop-blur-md md:inline-flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors lg:text-sm",
                    isActive
                      ? "bg-[var(--accent-primary)] text-[var(--text-on-accent)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-header)] p-1.5 backdrop-blur-md">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href="#contact"
              className="hidden rounded-full bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-on-accent)] transition-colors hover:bg-[var(--accent-hover)] sm:inline-flex"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] md:hidden"
            >
              {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        items={NAV_ITEMS}
        activeId={activeId}
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
