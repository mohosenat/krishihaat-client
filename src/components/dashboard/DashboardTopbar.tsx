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
  Search,
  House,
  X,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

interface DashboardTopbarProps {
  onMenuClick?: () => void;
  onToggleSidebar?: () => void;
  isCollapsed?: boolean;
  userName?: string;
  userImage?: string;
  userRole?: string;
}

export default function DashboardTopbar({
  onMenuClick,
  onToggleSidebar,
  isCollapsed = false,
  userName = "User",
  userImage,
  userRole = "User",
}: DashboardTopbarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [profileOpen, setProfileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setProfileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!searchQuery.trim()) return;

    toast.info("Dashboard search is not available yet.");
    setSearchQuery("");
    setSearchOpen(false);
  };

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
    <header className="sticky top-0 z-40 flex h-16 w-full shrink-0 items-center border-b border-[#E4EAD8] bg-white px-3 sm:h-[72px] sm:px-5 lg:px-7">
      {/* Left Section */}
      <div className="flex shrink-0 items-center gap-2">
        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open dashboard menu"
          className="flex size-9 items-center justify-center rounded-lg text-[#4F7602] transition-colors hover:bg-[#F0F5E7] lg:hidden"
        >
          <Menu size={21} />
        </button>

        {/* Desktop Sidebar Toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden size-9 items-center justify-center rounded-lg text-[#4F7602] transition-colors hover:bg-[#F0F5E7] lg:flex"
        >
          {isCollapsed ? (
            <PanelLeftOpen size={20} />
          ) : (
            <PanelLeftClose size={20} />
          )}
        </button>

        {/* Home */}
        <Link
          href="/"
          className="flex h-9 items-center gap-2 rounded-lg bg-[#F0F5E7] px-3 text-sm font-semibold text-[#4F7602] transition-colors hover:bg-[#E5EED5]"
        >
          <House size={16} />
          <span>Home</span>
        </Link>
      </div>

      {/* Center Search */}
      <div className="hidden flex-1 justify-center px-5 lg:flex">
        <form onSubmit={handleSearch} className="w-full max-w-[340px]">
          <div className="flex h-10 items-center gap-2.5 rounded-lg border border-[#E8EDDF] bg-[#F8FAF5] px-3 transition-colors focus-within:border-[#A8C47A] focus-within:bg-white">
            <Search size={17} className="shrink-0 text-[#82916C]" />

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dashboard..."
              aria-label="Search dashboard"
              className="w-full bg-transparent text-sm text-[#264C00] outline-none placeholder:text-[#9AA68B]"
            />
          </div>
        </form>
      </div>

      {/* Right Section */}
      <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2.5">
        {/* Mobile Search */}
        <button
          type="button"
          onClick={() => setSearchOpen((open) => !open)}
          aria-label="Toggle search"
          className="flex size-9 items-center justify-center rounded-lg text-[#5A8203] transition-colors hover:bg-[#F0F5E7] lg:hidden"
        >
          {searchOpen ? <X size={19} /> : <Search size={19} />}
        </button>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          title="Notifications"
          className="relative flex size-9 items-center justify-center rounded-lg text-[#5A8203] transition-colors hover:bg-[#F0F5E7]"
        >
          <Bell size={19} />
        </button>

        <div className="mx-1 hidden h-8 w-px bg-[#E8EDDF] sm:block" />

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((open) => !open)}
            className="flex items-center gap-2 rounded-lg px-1.5 py-1 transition-colors hover:bg-[#F7FAF0] sm:gap-2.5 sm:px-2"
          >
            {userImage ? (
              <img
                src={userImage}
                alt={userName}
                className="size-9 rounded-full border border-[#E4EAD8] object-cover"
              />
            ) : (
              <span className="flex size-9 items-center justify-center rounded-full bg-[#EAF3D7] text-[#4F7602]">
                <UserRound size={18} />
              </span>
            )}

            <span className="hidden text-left sm:block">
              <span className="block max-w-[115px] truncate text-[13px] font-semibold text-[#264C00]">
                {userName}
              </span>
              <span className="block text-[11px] capitalize text-[#82916C]">
                {userRole}
              </span>
            </span>

            <ChevronDown
              size={15}
              className={`hidden text-[#82916C] transition-transform sm:block ${
                profileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Dropdown */}
          {profileOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-[#E4EAD8] bg-white py-2 shadow-[0_8px_25px_rgba(38,76,0,0.10)]">
              <div className="border-b border-[#EEF2E7] px-4 py-3">
                <p className="truncate text-sm font-semibold text-[#264C00]">
                  {userName}
                </p>
                <p className="mt-0.5 text-xs capitalize text-[#82916C]">
                  {userRole} Account
                </p>
              </div>

              <Link
                href="/dashboard/profile"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-[#536342] transition-colors hover:bg-[#F7FAF0]"
              >
                <Settings size={16} className="text-[#719E03]" />
                My Profile
              </Link>

              <button
                type="button"
                disabled={signingOut}
                onClick={() => void handleSignOut()}
                className="flex w-full items-center gap-3 border-t border-[#EEF2E7] px-4 py-2.5 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
              >
                <LogOut size={16} />
                {signingOut ? "Signing out..." : "Sign Out"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Search Panel */}
      {searchOpen && (
        <form
          onSubmit={handleSearch}
          className="absolute left-0 top-full w-full border-b border-[#E4EAD8] bg-white p-3 shadow-md lg:hidden"
        >
          <div className="flex h-10 items-center gap-2 rounded-lg border border-[#E4EAD8] bg-[#F8FAF5] px-3">
            <Search size={17} className="text-[#719E03]" />

            <input
              autoFocus
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dashboard..."
              aria-label="Search dashboard"
              className="w-full bg-transparent text-sm text-[#264C00] outline-none placeholder:text-[#9AA68B]"
            />

            <button
              type="submit"
              className="rounded-md bg-[#719E03] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#5A8203]"
            >
              Search
            </button>
          </div>
        </form>
      )}
    </header>
  );
}
