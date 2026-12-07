"use client";

import type { Route } from "next";
import { usePathname } from "next/navigation";
import { ThemeProvider as NextThemeProvider } from "next-themes";
import type { ComponentProps } from "react";

/** Pages that are dark in both themes, header and footer included. */
const ALWAYS_DARK: readonly Route[] = ["/teamevl/online"];

/**
 * Wraps next-themes so the rest of the tree stays server components.
 * `attribute="class"` puts `.dark` on <html>, which shadcn's `@custom-variant
 * dark` and the globals.css token blocks both key off.
 */
export function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemeProvider>) {
  const pathname = usePathname();
  const forcedTheme = ALWAYS_DARK.some((route) => pathname === route)
    ? "dark"
    : undefined;
  return (
    <NextThemeProvider {...props} forcedTheme={forcedTheme}>
      {children}
    </NextThemeProvider>
  );
}
