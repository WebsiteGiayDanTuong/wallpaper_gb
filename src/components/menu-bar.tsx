"use client";

import { useTranslations } from "next-intl";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * Route segments are shared by both locales (only the content differs), and each
 * key below must have a matching label in messages/<locale>.json under "nav".
 */
const NAV_ITEMS = [
  { href: "/wallpaper" as const, key: "wallpaper" as const },
  { href: "/wall_murals" as const, key: "wall_murals" as const },
  { href: "/others" as const, key: "others" as const },
  { href: "/sales" as const, key: "sales" as const },
  { href: "/news" as const, key: "news" as const },
];

export function MenuBar() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <NavigationMenu aria-label={t("label")} className="max-w-full">
      <NavigationMenuList className="flex-wrap">
        {NAV_ITEMS.map(({ href, key }) => (
          <NavigationMenuItem key={key}>
            <NavigationMenuLink
              active={pathname === href || pathname.startsWith(`${href}/`)}
              render={<Link href={href} />}
              className={cn(
                navigationMenuTriggerStyle(),
                "rounded-none px-3 text-[0.72rem] tracking-[0.16em] uppercase",
              )}
            >
              {t(key)}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
