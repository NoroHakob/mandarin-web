"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { useAuth } from "@/lib/auth";
import { PUBLIC_PATHS } from "./auth/AppGate";
import { TABS, isTabActive } from "./navTabs";

/** Non-tab routes that also get the full-width column at lg+ (they have their own desktop layout). */
const WIDE_ROUTES = ["/conversation", "/practise"];

/**
 * Marks <html data-desktop-shell> while a signed-in user is on a (tabs) route, so globals.css can
 * widen .app-column at lg+. Derived from the pathname (not from the (tabs) layout mounting), because
 * hidden routes stay mounted and mount/cleanup order between layout instances isn't reliable.
 * Signed-out users also get it while AppGate shows the intro screen; public pages (callback, legal)
 * keep the 430px column.
 */
export default function DesktopShellFlag() {
  const pathname = usePathname();
  const { session, loading } = useAuth();
  const isSignedInShell =
    !!session &&
    (TABS.some((t) => isTabActive(pathname, t.href)) || WIDE_ROUTES.includes(pathname));
  // Exactly the case where AppGate renders <IntroScreen /> (it has its own desktop layout).
  const isIntro = !session && !PUBLIC_PATHS.includes(pathname);
  const isShell = !loading && (isSignedInShell || isIntro);

  useLayoutEffect(() => {
    if (isShell) document.documentElement.dataset.desktopShell = "true";
    else delete document.documentElement.dataset.desktopShell;
  }, [isShell]);

  return null;
}
