"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { ACTIVE_COLOR, INACTIVE_COLOR, TABS, isTabActive } from "./navTabs";

/** Desktop navigation (lg+). Mobile uses TabBar; both read the same TABS. */
export default function Sidebar({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const { user, profile, isPremium } = useAuth();
  // Same fallback chain as the profile page.
  const displayName = profile?.full_name?.trim() || user?.email?.split("@")[0] || "Learner";

  return (
    <aside
      className={`w-[264px] shrink-0 flex-col border-r border-border bg-white px-[18px] py-7 ${className}`}
    >
      <div className="mb-8 flex items-center gap-2 px-2">
        <Image src="/images/logo.png" alt="" width={28} height={28} className="rounded-xl" />
        <span className="text-xl font-bold text-text">Convo</span>
      </div>

      <nav aria-label="Main" className="flex flex-col gap-1">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = isTabActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] font-semibold transition-colors hover:bg-black/[0.04]"
              style={
                active
                  ? { color: ACTIVE_COLOR, backgroundColor: `${ACTIVE_COLOR}1a` }
                  : { color: INACTIVE_COLOR }
              }
            >
              <Icon size={22} aria-hidden />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-3 px-2 pt-6">
        <div
          aria-hidden
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-base font-bold text-white"
        >
          {displayName.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-text">{displayName}</p>
          <p className="text-xs text-subdued">{isPremium ? "Premium Active" : "Free"}</p>
        </div>
      </div>
    </aside>
  );
}
