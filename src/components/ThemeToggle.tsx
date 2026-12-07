"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

/**
 * Light/dark switch.
 *
 * Both icons are always rendered and swapped by the `dark:` variant, so server
 * and client markup are identical: no hydration mismatch, no mounted flag.
 * `resolvedTheme` is read only inside the click handler, which runs after
 * hydration by definition.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme, forcedTheme } = useTheme();
  if (forcedTheme) return null;

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle light or dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="size-4 dark:hidden" />
      <Moon className="hidden size-4 dark:block" />
    </Button>
  );
}
