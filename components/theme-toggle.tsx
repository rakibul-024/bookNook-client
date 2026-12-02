"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

// Hydration-safe "has mounted" signal: false during SSR/first paint on the
// client, true afterwards — without setState-in-effect.
const emptySubscribe = () => () => {};
const mountedSnapshot = () => true;
const serverSnapshot = () => false;

/**
 * Sun / Moon theme toggle.
 *
 * Renders a neutral placeholder until mounted so the server-rendered HTML
 * never disagrees with the client (no hydration mismatch), then swaps in the
 * theme-aware icons with a smooth cross-rotate transition.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    mountedSnapshot,
    serverSnapshot,
  );

  const isDark = mounted && resolvedTheme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={
        mounted
          ? `Switch to ${isDark ? "light" : "dark"} mode`
          : "Toggle theme"
      }
      title={
        mounted
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Toggle theme"
      }
      onClick={handleToggle}
      className={`rounded-lg text-slate-700 dark:text-slate-200 transition-colors hover:bg-emerald-50 dark:hover:bg-emerald-950/70 hover:text-[#047857] dark:hover:text-[#34D399] ${className}`}
    >
      {mounted ? (
        <span className="relative block h-4 w-4">
          <Sun
            aria-hidden="true"
            className={`absolute inset-0 h-4 w-4 transition-all duration-300 ${
              isDark
                ? "rotate-90 scale-0 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <Moon
            aria-hidden="true"
            className={`absolute inset-0 h-4 w-4 transition-all duration-300 ${
              isDark
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-0 opacity-0"
            }`}
          />
        </span>
      ) : (
        <span className="block h-4 w-4" aria-hidden="true" />
      )}
    </Button>
  );
}
