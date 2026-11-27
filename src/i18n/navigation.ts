import { createNavigation } from "next-intl/navigation";

import { routing } from "./routing";

// Locale-aware replacements for next/link and friends. Use these instead of the
// next/navigation imports so the current locale prefix is kept.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
