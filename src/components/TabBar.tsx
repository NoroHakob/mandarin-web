"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ACTIVE_COLOR, INACTIVE_COLOR, TABS, isTabActive } from "./navTabs";

export { ACTIVE_COLOR, INACTIVE_COLOR, TABS } from "./navTabs";

export default function TabBar({ className = "" }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className={`flex shrink-0 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] ${className}`}
    >
      {TABS.map(({ href, label, icon: Icon }) => {
        const active = isTabActive(pathname, href);
        const color = active ? ACTIVE_COLOR : INACTIVE_COLOR;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className="flex flex-1 flex-col items-center justify-center gap-0.5 pt-2 pb-1.5"
            style={{ color }}
          >
            <Icon size={28} aria-hidden />
            <span className="text-[10px] font-medium">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
