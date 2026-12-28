"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ShoppingBasket,
  Sprout,
  ChevronDown,
  UserRound,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { operatorService } from "@/services/operator.service";
import type { OperatorProfile } from "@/types/operator.types";
import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Harvest Batches", href: "/batches" },
  { name: "AI Assistant", href: "/ai-assistant" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profile, setProfile] = useState<OperatorProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    let active = true;

    setProfileLoading(true);

    operatorService
      .getMyProfile()
      .then((user) => {
        if (active) setProfile(user);
      })
      .catch(() => {
        if (active) setProfile(null);
      })
      .finally(() => {
        if (active) setProfileLoading(false);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const dashboardHref = profile ? `/dashboard/${profile.role}` : "/dashboard";

  const roleLabel = {
    user: "User",
    operator: "Operator",
    admin: "Admin",
  }[profile?.role ?? "user"];

  const roleStyles = {
    user: "border-[#DCEBC0] bg-[#F0F7E5] text-[#567D0A]",
    operator: "border-[#D5E8B4] bg-[#EAF3D7] text-[#4F7602]",
    admin: "border-[#D9D0F5] bg-[#F1EDFC] text-[#7051A6]",
  }[profile?.role ?? "user"];

  const signOut = async () => {
    try {
      await authClient.signOut();

      setProfile(null);
      setMobileMenuOpen(false);

      toast.success("You have signed out.");

      router.push("/");
      router.refresh();
    } catch {
      toast.error("Unable to sign out. Please try again.");
    }
  };

  const accountActions = profile ? (
    <DropdownMenu>
      <DropdownMenuTrigger
        type="button"
        className="flex items-center gap-2 rounded-xl border border-[#E4EAD8] px-2.5 py-2 text-sm font-semibold text-[#264C00] hover:bg-[#F7FAF0]"
      >
        <Avatar className="size-8">
          <AvatarImage src={profile.image || ""} alt={profile.name} />
          <AvatarFallback className="bg-[#EAF3D7] text-[#4F7602]">
            <UserRound size={17} />
          </AvatarFallback>
        </Avatar>

        <span className="max-w-[110px] truncate">{profile.name}</span>

        <ChevronDown
          size={15}
          className="text-[#82916D] transition-transform duration-200 group-data-[popup-open]:rotate-180"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={12}
        className="w-[290px] overflow-hidden rounded-2xl border border-[#E4EAD8] bg-white p-0 shadow-[0_12px_40px_rgba(38,76,0,0.14)]"
      >
        {/* Profile Information */}
        <div className="bg-gradient-to-br from-[#F7FAF0] via-white to-[#EDF4DF] px-4 py-5">
          <div className="flex items-center gap-3">
            <Avatar className="size-12 border-2 border-white shadow-md">
              <AvatarImage src={profile.image || ""} alt={profile.name} />
              <AvatarFallback className="bg-[#EAF3D7] text-[#4F7602]">
                <UserRound size={23} />
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-bold text-[#264C00]">
                {profile.name}
              </p>

              <p className="mt-1 truncate text-xs font-medium text-[#82916D]">
                {profile.email}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E4EAD8] bg-white/80 px-3 py-2">
            <span className="text-xs font-semibold text-[#82916D]">
              Account Role
            </span>

            <Badge
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${roleStyles}`}
            >
              {roleLabel}
            </Badge>
          </div>

          {profile.role === "operator" && (
            <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#6D8B3B]">
              <ShieldCheck size={13} />
              {profile.isVerified
                ? "Verified Operator"
                : "Verification Pending"}
            </div>
          )}
        </div>

        <DropdownMenuSeparator className="m-0 bg-[#EEF2E7]" />

        {/* Account Navigation */}
        <div className="p-2">
          <DropdownMenuItem
            onClick={() => {
              router.push(dashboardHref);
              setMobileMenuOpen(false);
            }}
            className="cursor-pointer gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#536342] focus:bg-[#F0F5E8] focus:text-[#4F7602]"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#F0F5E8] text-[#719E03]">
              <LayoutDashboard size={17} />
            </span>
            Dashboard
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => {
              router.push("/dashboard/profile");
              setMobileMenuOpen(false);
            }}
            className="cursor-pointer gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#536342] focus:bg-[#F0F5E8] focus:text-[#4F7602]"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#F0F5E8] text-[#719E03]">
              <UserRound size={17} />
            </span>
            My Profile
          </DropdownMenuItem>
        </div>

        <DropdownMenuSeparator className="m-0 bg-[#EEF2E7]" />

        {/* Logout */}
        <div className="p-2">
          <DropdownMenuItem
            onClick={() => void signOut()}
            className="cursor-pointer gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 focus:bg-red-50 focus:text-red-700"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-red-50">
              <LogOut size={17} />
            </span>
            Sign Out
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : profileLoading ? (
    <div className="h-10 w-24 animate-pulse rounded-xl bg-[#F0F4E8]" />
  ) : (
    <>
      <Link
        href="/login"
        className="rounded-lg px-4 py-2.5 text-sm font-semibold text-[#4F7602] transition-colors hover:bg-[#F7FAF0]"
      >
        Login
      </Link>

      <Link
        href="/register"
        className="rounded-lg bg-[#719E03] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
      >
        Get Started
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E4EAD8] bg-white/95 backdrop-blur-md">
      <div className="page-container">
        <div className="flex h-[72px] items-center justify-between">
          {/* Brand */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex size-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-sm">
              <Sprout size={23} strokeWidth={2.2} />
            </div>

            <div className="flex flex-col">
              <span className="text-[23px] font-extrabold leading-none tracking-tight text-[#264C00]">
                Krishi<span className="text-[#719E03]">Haat</span>
              </span>

              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-[#82916D]">
                Farm to Home
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[14px] font-semibold transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-[#719E03]"
                    : "text-[#526047] hover:text-[#719E03]"
                }`}
              >
                {link.name}

                {isActive(link.href) && (
                  <span className="absolute -bottom-[9px] left-0 h-[2px] w-full rounded-full bg-brand-gradient" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Account */}
          <div className="hidden items-center gap-3 lg:flex">
            {accountActions}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex size-10 items-center justify-center rounded-lg border border-[#E4EAD8] text-[#264C00] transition-colors hover:bg-[#F7FAF0] lg:hidden"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E4EAD8] py-4 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive(link.href)
                      ? "bg-[#F0F4E8] text-[#719E03]"
                      : "text-[#526047] hover:bg-[#F7FAF0] hover:text-[#719E03]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="mt-4 flex items-center justify-center gap-3 border-t border-[#E4EAD8] pt-4">
              {accountActions}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
