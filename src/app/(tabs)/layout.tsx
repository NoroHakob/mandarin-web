import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import TabBar from "@/components/TabBar";

/**
 * Tab screens fill the space above the tab bar; each page manages its own scroll area.
 * At lg+ the tab bar is replaced by a left sidebar.
 */
export default function TabsLayout({ children }: { children: ReactNode }) {
  return (
    <div data-desktop-shell className="absolute inset-0 flex bg-white">
      <Sidebar className="hidden lg:flex" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="relative min-h-0 flex-1">{children}</div>
        <TabBar className="lg:hidden" />
      </div>
    </div>
  );
}
