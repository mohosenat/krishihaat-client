"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Menu,
  ChevronDown,
  UserRound,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  Settings,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

interface DashboardTopbarProps {
  onMenuClick?: () => void;
  onToggleSidebar?: () => void;
  isCollapsed?: boolean;
  userName?: string;
  userImage?: string;
}

const pageTitles: Record<string, string> = {
  "/dashboard/user": "Overview",
  "/dashboard/operator": "Overview",
  "/dashboard/admin": "Overview",
  "/dashboard/operator/add-batch": "Add Batch",
  "/dashboard/operator/my-batches": "My Batches",
  "/dashboard/profile": "My Profile",
};

export default function DashboardTopbar({
  onMenuClick,
  onToggleSidebar,
  isCollapsed = false,
  userName = "User",
  userImage,
}: DashboardTopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => setProfileOpen(false), [pathname]);

  const pageTitle =
    pageTitles[pathname] ??
    (pathname.startsWith("/dashboard/operator/my-batches/") ? "Batch Orders" : undefined) ??
    pathname.split("/").filter(Boolean).at(-1)?.replace(/-/g, " ") ??
    "Dashboard";

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await authClient.signOut();
      toast.success("You have signed out.");
      router.replace("/login");
      router.refresh();
    } catch {
      toast.error("Unable to sign out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-[76px] w-full items-center justify-between border-b border-[#E4EAD8] bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open dashboard menu"
          className="flex size-10 shrink-0 items-center justify-center rounded-xl text-[#4F7602] transition-colors hover:bg-[#F0F5E7] lg:hidden"
        >
          <Menu size={23} />
        </button>
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden size-10 shrink-0 items-center justify-center rounded-xl text-[#5A8203] transition-colors hover:bg-[#F0F5E7] lg:flex"
        >
          {isCollapsed ? <PanelLeftOpen size={21} /> : <PanelLeftClose size={21} />}
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold capitalize text-[#264C00] sm:text-xl">{pageTitle}</h1>
          <p className="hidden text-xs text-[#82916C] sm:block">
            Welcome back! Here&apos;s what&apos;s happening today.
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <button
          type="button"
          aria-label="Notifications"
          title="Notifications"
          className="relative flex size-10 items-center justify-center rounded-xl text-[#5A8203] transition-colors hover:bg-[#F0F5E7]"
        >
          <Bell size={20} />
        </button>
        <div className="mx-1 hidden h-9 w-px bg-[#E4EAD8] sm:block" />
        <div className="relative">
          <button
            type="button"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((open) => !open)}
            className="flex items-center gap-2 rounded-xl p-1.5 transition-colors hover:bg-[#F7FAF0] sm:gap-3 sm:px-2"
          >
            {userImage ? (
              <img src={userImage} alt={userName} className="size-9 rounded-full border border-[#E4EAD8] object-cover" />
            ) : (
              <span className="flex size-9 items-center justify-center rounded-full bg-[#EAF3D7] text-[#4F7602]"><UserRound size={19} /></span>
            )}
            <span className="hidden text-left sm:block">
              <span className="block max-w-[120px] truncate text-sm font-semibold text-[#264C00]">{userName}</span>
              <span className="block text-xs text-[#82916C]">Account</span>
            </span>
            <ChevronDown size={16} className={`hidden text-[#82916C] transition sm:block ${profileOpen ? "rotate-180" : ""}`} />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-[#E4EAD8] bg-white py-1 shadow-xl">
              <Link href="/dashboard/profile" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-[#536342] hover:bg-[#F7FAF0]">
                <Settings size={17} className="text-[#719E03]" /> My Profile
              </Link>
              <button
                type="button"
                disabled={signingOut}
                onClick={() => void handleSignOut()}
                className="flex w-full items-center gap-3 border-t border-[#EEF2E7] px-4 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-60"
              >
                <LogOut size={17} /> {signingOut ? "Signing out..." : "Sign Out"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
