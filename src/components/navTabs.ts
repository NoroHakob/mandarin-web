import type { IconType } from "react-icons";
import { IoChatbubbles, IoPerson, IoSchool } from "react-icons/io5";

/** Main navigation — shared by the mobile TabBar and the desktop Sidebar. */
export const TABS: { href: string; label: string; icon: IconType }[] = [
  { href: "/lessons", label: "Lessons", icon: IoSchool },
  { href: "/conversations", label: "Conversations", icon: IoChatbubbles },
  { href: "/profile", label: "Profile", icon: IoPerson },
];

export const ACTIVE_COLOR = "#0a7ea4";
export const INACTIVE_COLOR = "#687076";

export function isTabActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
